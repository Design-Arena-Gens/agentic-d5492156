'use client';

import { useMemo, useState } from "react";
import {
  Bell,
  Plus,
  ArrowUpRight,
  ArrowDownLeft,
  LineChart,
  PieChart,
  BarChart3,
  ListFilter,
  Sparkles,
  WalletCards,
  Layers,
} from "lucide-react";
import { WalletCard } from "@/components/WalletCard";
import { TransactionItem } from "@/components/TransactionItem";
import { FilterChips } from "@/components/FilterChips";
import { formatCurrency } from "@/lib/format";

const rangeOptions = ["Hôm nay", "Tuần này", "Tháng này"] as const;

const wallets = [
  {
    id: "w1",
    name: "Ví Tiền Mặt",
    balance: 4550000,
    type: "Tiền mặt",
    trend: 5.2,
    accent: "#6366f1",
    muted: "#312e81",
  },
  {
    id: "w2",
    name: "Thẻ Ghi Nợ ACB",
    balance: 12850000,
    type: "Ngân hàng",
    trend: 2.1,
    accent: "#22d3ee",
    muted: "#0f172a",
  },
  {
    id: "w3",
    name: "Ví Du Lịch",
    balance: 3200000,
    type: "Tiết kiệm",
    trend: -1.4,
    accent: "#f97316",
    muted: "#7c2d12",
  },
] as const;

const categories = [
  {
    id: "c1",
    name: "Ăn uống",
    type: "Chi tiêu",
    icon: "🍜",
    spent: 1950000,
    budget: 3000000,
  },
  {
    id: "c2",
    name: "Di chuyển",
    type: "Chi tiêu",
    icon: "🚗",
    spent: 850000,
    budget: 1200000,
  },
  {
    id: "c3",
    name: "Thu nhập phụ",
    type: "Thu nhập",
    icon: "💼",
    spent: 5600000,
    budget: 4800000,
  },
] as const;

const transactions = [
  {
    id: "t1",
    walletId: "w2",
    categoryId: "c1",
    categoryName: "Ăn uống",
    categoryIcon: "🥗",
    subCategoryName: "Đồ ăn trưa",
    type: "Chi tiêu" as const,
    amount: -125000,
    date: "2024-10-08T04:30:00.000Z",
    description: "Salad văn phòng",
    walletName: "Thẻ Ghi Nợ ACB",
    locationLabel: "Quận 1, TP.HCM",
  },
  {
    id: "t2",
    walletId: "w1",
    categoryId: "c2",
    categoryName: "Di chuyển",
    categoryIcon: "🛵",
    type: "Chi tiêu" as const,
    amount: -42000,
    date: "2024-10-08T02:10:00.000Z",
    description: "Gửi xe ngày làm việc",
    walletName: "Ví Tiền Mặt",
    locationLabel: "Bitexco Tower",
  },
  {
    id: "t3",
    walletId: "w3",
    categoryId: "c3",
    categoryName: "Thu nhập phụ",
    categoryIcon: "💻",
    type: "Thu nhập" as const,
    amount: 1800000,
    date: "2024-10-07T13:45:00.000Z",
    description: "Thiết kế giao diện AppCare",
    walletName: "Ví Du Lịch",
  },
  {
    id: "t4",
    walletId: "w2",
    categoryId: "c1",
    categoryName: "Ăn uống",
    categoryIcon: "☕️",
    subCategoryName: "Cà phê",
    type: "Chi tiêu" as const,
    amount: -75000,
    date: "2024-10-06T08:20:00.000Z",
    description: "Cold brew sáng",
    walletName: "Thẻ Ghi Nợ ACB",
    locationLabel: "Lê Thánh Tôn",
  },
  {
    id: "t5",
    walletId: "w1",
    categoryId: "c2",
    categoryName: "Di chuyển",
    categoryIcon: "🚕",
    type: "Chi tiêu" as const,
    amount: -145000,
    date: "2024-10-05T11:05:00.000Z",
    description: "Taxiair sân bay",
    walletName: "Ví Tiền Mặt",
  },
] as const;

const insights = [
  {
    title: "Cân đối dòng tiền",
    value: "63%",
    description: "Thu nhập tháng này cao hơn chi tiêu 37%.",
    icon: <LineChart className="h-4 w-4" />,
  },
  {
    title: "Mức sử dụng ví",
    value: "3 ví",
    description: "Ví Tiền Mặt dùng thường xuyên nhất tuần này.",
    icon: <WalletCards className="h-4 w-4" />,
  },
  {
    title: "Danh mục nổi bật",
    value: "Ăn uống",
    description: "Chiếm 38% tổng chi tiêu 7 ngày qua.",
    icon: <PieChart className="h-4 w-4" />,
  },
] as const;

type RangeOption = (typeof rangeOptions)[number];

const getRangeStart = (range: RangeOption) => {
  const now = new Date();
  const start = new Date(now);

  switch (range) {
    case "Hôm nay": {
      start.setHours(0, 0, 0, 0);
      return start;
    }
    case "Tuần này": {
      start.setDate(now.getDate() - 6);
      start.setHours(0, 0, 0, 0);
      return start;
    }
    case "Tháng này": {
      start.setDate(1);
      start.setHours(0, 0, 0, 0);
      return start;
    }
    default:
      return start;
  }
};

export default function Home() {
  const [activeRange, setActiveRange] = useState<RangeOption>("Tuần này");

  const filteredTransactions = useMemo(() => {
    const rangeStart = getRangeStart(activeRange).getTime();

    return transactions.filter(
      (transaction) => new Date(transaction.date).getTime() >= rangeStart,
    );
  }, [activeRange]);

  const totalBalance = wallets.reduce((sum, wallet) => sum + wallet.balance, 0);
  const totalExpense = filteredTransactions
    .filter((item) => item.type === "Chi tiêu")
    .reduce((sum, item) => sum + Math.abs(item.amount), 0);
  const totalIncome = filteredTransactions
    .filter((item) => item.type === "Thu nhập")
    .reduce((sum, item) => sum + item.amount, 0);

  const expenseShare = totalIncome
    ? Math.round((totalExpense / totalIncome) * 100)
    : 0;

  return (
    <div className="min-h-screen bg-transparent">
      <div className="mx-auto flex min-h-screen max-w-md flex-col px-5 pb-24 pt-10">
        <header className="flex items-center justify-between">
          <div>
            <p className="text-sm text-slate-300">Chào buổi sáng 👋</p>
            <h1 className="text-xl font-semibold text-white">
              Nguyễn Thanh Hà
            </h1>
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              className="relative flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-900/70 text-slate-200 shadow-lg"
            >
              <Bell className="h-5 w-5" />
              <span className="absolute right-2 top-2 h-2.5 w-2.5 rounded-full bg-emerald-400" />
            </button>
            <button
              type="button"
              className="flex h-11 items-center gap-2 rounded-2xl bg-emerald-500 px-4 text-sm font-semibold text-slate-950 shadow-xl shadow-emerald-500/40 transition hover:bg-emerald-400"
            >
              <Plus className="h-4 w-4" />
              Ghi giao dịch
            </button>
          </div>
        </header>

        <section className="mt-8 rounded-3xl border border-white/10 bg-slate-900/80 p-5 shadow-2xl shadow-slate-900/40 backdrop-blur">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-slate-300">Tổng tài sản</p>
              <p className="mt-2 text-3xl font-semibold text-white">
                {formatCurrency(totalBalance)}
              </p>
              <p className="mt-2 text-xs text-slate-400">
                Đồng bộ trực tiếp từ Wallet Service & Transaction Service
              </p>
            </div>
            <div className="rounded-2xl bg-white/10 p-3 text-xs text-emerald-200">
              <p className="flex items-center gap-1 font-semibold">
                <ArrowUpRight className="h-3.5 w-3.5" />
                12,4%
              </p>
              <p className="mt-1 text-[11px] text-emerald-100/80">
                So với tháng trước
              </p>
            </div>
          </div>
          <div className="mt-5 flex items-center justify-between rounded-2xl bg-slate-950/60 p-4">
            <div>
              <p className="text-xs text-slate-400">Thu nhập {activeRange}</p>
              <p className="mt-1 text-base font-semibold text-emerald-200">
                {totalIncome > 0 ? formatCurrency(totalIncome) : "Đang cập nhật"}
              </p>
            </div>
            <div className="h-10 w-px bg-slate-800/60" />
            <div>
              <p className="text-xs text-slate-400">Chi tiêu {activeRange}</p>
              <p className="mt-1 text-base font-semibold text-rose-200">
                {totalExpense > 0
                  ? formatCurrency(totalExpense)
                  : "Đang cập nhật"}
              </p>
            </div>
            <div className="h-10 w-px bg-slate-800/60" />
            <div>
              <p className="text-xs text-slate-400">Tỷ lệ chi tiêu</p>
              <p className="mt-1 text-base font-semibold text-slate-200">
                {expenseShare > 0 ? `${expenseShare}%` : "0%"}
              </p>
            </div>
          </div>
        </section>

        <section className="mt-8 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-white">Ví của bạn</h2>
            <button
              type="button"
              className="text-xs font-medium text-emerald-300 hover:text-emerald-200"
            >
              Xem tất cả
            </button>
          </div>
          <div className="grid gap-4">
            {wallets.map((wallet, index) => (
              <WalletCard
                key={wallet.id}
                name={wallet.name}
                balance={wallet.balance}
                type={wallet.type}
                trend={wallet.trend}
                accent={wallet.accent}
                muted={wallet.muted}
                highlighted={index === 1}
              />
            ))}
          </div>
        </section>

        <section className="mt-10 rounded-3xl border border-slate-800/50 bg-slate-900/70 p-5 shadow-xl">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-semibold text-white">
                Phân bổ danh mục
              </h2>
              <p className="text-xs text-slate-400">
                Dữ liệu Category Service & Transaction Service
              </p>
            </div>
            <Layers className="h-5 w-5 text-emerald-300" />
          </div>
          <div className="mt-5 space-y-4">
            {categories.map((category) => {
              const ratio = Math.min(
                100,
                Math.round((category.spent / category.budget) * 100),
              );
              const isExpense = category.type === "Chi tiêu";

              return (
                <div
                  key={category.id}
                  className="rounded-2xl bg-slate-950/60 p-4 shadow-inner"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="text-2xl select-none">
                        {category.icon}
                      </span>
                      <div>
                        <p className="text-sm font-semibold text-white">
                          {category.name}
                        </p>
                        <p className="text-xs text-slate-400">
                          {isExpense ? "Ngân sách" : "Mục tiêu"}{" "}
                          {formatCurrency(category.budget)}
                        </p>
                      </div>
                    </div>
                    <span
                      className={`text-sm font-semibold ${
                        isExpense ? "text-rose-200" : "text-emerald-200"
                      }`}
                    >
                      {ratio}%
                    </span>
                  </div>
                  <div className="mt-3 h-2 rounded-full bg-slate-800/70">
                    <div
                      className={`h-full rounded-full ${
                        isExpense ? "bg-rose-400" : "bg-emerald-400"
                      }`}
                      style={{ width: `${ratio}%` }}
                    />
                  </div>
                  <div className="mt-2 flex items-center justify-between text-xs text-slate-400">
                    <span>Đã dùng {formatCurrency(category.spent)}</span>
                    <span>
                      Còn lại{" "}
                      {formatCurrency(Math.max(category.budget - category.spent, 0))}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section className="mt-10">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-white">Giao dịch gần đây</h2>
            <button
              type="button"
              className="flex items-center gap-2 rounded-full border border-slate-800/60 bg-slate-900/60 px-3 py-1.5 text-xs text-slate-200"
            >
              <ListFilter className="h-3.5 w-3.5" />
              Bộ lọc nâng cao
            </button>
          </div>

          <div className="mt-4">
            <FilterChips
              options={rangeOptions}
              active={activeRange}
              onSelect={setActiveRange}
            />
          </div>

          <div className="mt-5 space-y-4">
            {filteredTransactions.map((transaction) => (
              <TransactionItem key={transaction.id} {...transaction} />
            ))}
            {filteredTransactions.length === 0 && (
              <div className="rounded-2xl border border-dashed border-slate-700/70 bg-slate-900/40 p-6 text-center text-sm text-slate-400">
                Chưa có giao dịch nào trong khoảng thời gian này.
              </div>
            )}
          </div>
        </section>

        <section className="mt-10 rounded-3xl border border-slate-800/50 bg-gradient-to-br from-slate-900 to-slate-950 p-5 shadow-2xl shadow-slate-900/40">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-white">Trợ lý thông minh</h2>
            <Sparkles className="h-5 w-5 text-emerald-300" />
          </div>
          <div className="mt-4 grid gap-4">
            {insights.map((insight) => (
              <div
                key={insight.title}
                className="flex items-start gap-3 rounded-2xl bg-slate-900/60 p-3 text-sm text-slate-200"
              >
                <div className="flex h-9 w-9 items-center justify-center rounded-2xl bg-emerald-500/15 text-emerald-300">
                  {insight.icon}
                </div>
                <div className="flex-1">
                  <p className="text-xs text-slate-400">{insight.title}</p>
                  <p className="text-base font-semibold text-white">
                    {insight.value}
                  </p>
                  <p className="text-xs text-slate-300">{insight.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      <nav className="fixed inset-x-0 bottom-0 mx-auto mb-4 w-full max-w-md px-5">
        <div className="flex items-center justify-between rounded-3xl border border-slate-800/60 bg-slate-900/90 p-3 shadow-2xl backdrop-blur">
          <button
            type="button"
            className="flex flex-1 flex-col items-center gap-1 rounded-2xl bg-slate-800/70 py-2 text-xs font-semibold text-white"
          >
            <BarChart3 className="h-5 w-5" />
            Tổng quan
          </button>
          <button
            type="button"
            className="flex flex-1 flex-col items-center gap-1 py-2 text-xs text-slate-300"
          >
            <ArrowDownLeft className="h-5 w-5" />
            Chi tiêu
          </button>
          <button
            type="button"
            className="flex flex-1 flex-col items-center gap-1 py-2 text-xs text-slate-300"
          >
            <ArrowUpRight className="h-5 w-5" />
            Thu nhập
          </button>
          <button
            type="button"
            className="flex flex-1 flex-col items-center gap-1 py-2 text-xs text-slate-300"
          >
            <PieChart className="h-5 w-5" />
            Danh mục
          </button>
        </div>
      </nav>
    </div>
  );
}
