import type { CSSProperties } from "react";
import { Wallet2, TrendingUp, TrendingDown } from "lucide-react";
import { formatCurrency } from "@/lib/format";

type WalletCardProps = {
  name: string;
  balance: number;
  type: string;
  trend: number;
  accent: string;
  muted: string;
  highlighted?: boolean;
};

export const WalletCard = ({
  name,
  balance,
  type,
  trend,
  accent,
  muted,
  highlighted = false,
}: WalletCardProps) => {
  const isPositive = trend >= 0;

  return (
    <div
      className={`relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br p-5 shadow-lg transition-transform duration-300 ${
        highlighted
          ? "from-[var(--accent)] to-[var(--muted)] scale-[1.02]"
          : "from-slate-900/95 to-slate-900/30 hover:scale-[1.01]"
      }`}
      style={
        {
          "--accent": accent,
          "--muted": muted,
        } as CSSProperties
      }
    >
      <div className="flex items-center justify-between">
        <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-medium text-white/90">
          {type}
        </span>
        <Wallet2 className="h-5 w-5 text-white/80" />
      </div>
      <div className="mt-6 space-y-3 text-white">
        <p className="text-sm text-white/80">Số dư hiện tại</p>
        <p className="text-3xl font-semibold">{formatCurrency(balance)}</p>
        <div className="flex items-center gap-2 text-sm">
          {isPositive ? (
            <TrendingUp className="h-4 w-4 text-emerald-300" />
          ) : (
            <TrendingDown className="h-4 w-4 text-rose-300" />
          )}
          <span className={isPositive ? "text-emerald-200" : "text-rose-200"}>
            {isPositive ? "+" : ""}
            {trend.toFixed(1)}% trong 30 ngày
          </span>
        </div>
      </div>
      <div className="pointer-events-none absolute -bottom-10 right-0 h-24 w-24 rounded-full bg-white/10 blur-2xl" />
      <div className="pointer-events-none absolute -top-10 left-12 h-24 w-24 rounded-full bg-white/5 blur-2xl" />
      <div className="mt-4 text-sm font-medium text-white">{name}</div>
    </div>
  );
};
