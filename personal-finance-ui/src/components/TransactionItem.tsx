import { MapPin, ChevronRight } from "lucide-react";
import { formatCurrency, formatShortDate, formatTime } from "@/lib/format";

export type TransactionItemProps = {
  categoryIcon: string;
  categoryName: string;
  subCategoryName?: string;
  description?: string;
  walletName: string;
  amount: number;
  type: "Chi tiêu" | "Thu nhập";
  date: string;
  locationLabel?: string;
};

export const TransactionItem = ({
  categoryIcon,
  categoryName,
  subCategoryName,
  description,
  walletName,
  amount,
  type,
  date,
  locationLabel,
}: TransactionItemProps) => {
  const isExpense = type === "Chi tiêu";

  return (
    <article className="flex items-center gap-4 rounded-2xl border border-slate-800/40 bg-slate-900/65 p-4 shadow-md backdrop-blur">
      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-800 text-lg">
        <span className="select-none">{categoryIcon}</span>
      </div>
      <div className="flex-1 space-y-1">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-semibold text-white">{categoryName}</p>
            {subCategoryName && (
              <p className="text-xs text-slate-300">{subCategoryName}</p>
            )}
          </div>
          <p
            className={`text-sm font-semibold ${
              isExpense ? "text-rose-300" : "text-emerald-300"
            }`}
          >
            {isExpense ? "-" : "+"}
            {formatCurrency(Math.abs(amount))}
          </p>
        </div>
        <div className="flex items-center gap-2 text-xs text-slate-400">
          <span>{formatShortDate(date)}</span>
          <span>•</span>
          <span>{formatTime(date)}</span>
          <span>•</span>
          <span>{walletName}</span>
        </div>
        {description && (
          <p className="text-xs text-slate-300">{description}</p>
        )}
        {locationLabel && (
          <div className="flex items-center gap-1 text-xs text-slate-400">
            <MapPin className="h-3.5 w-3.5" />
            <span>{locationLabel}</span>
          </div>
        )}
      </div>
      <ChevronRight className="h-4 w-4 text-slate-600" />
    </article>
  );
};
