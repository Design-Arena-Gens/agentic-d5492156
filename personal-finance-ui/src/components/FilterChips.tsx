type FilterChipsProps<T extends string> = {
  options: readonly T[];
  active: T;
  onSelect: (value: T) => void;
};

export const FilterChips = <T extends string>({
  options,
  active,
  onSelect,
}: FilterChipsProps<T>) => (
  <div className="flex gap-2 overflow-x-auto pb-1">
    {options.map((option) => {
      const isActive = option === active;
      return (
        <button
          key={option}
          type="button"
          onClick={() => onSelect(option)}
          className={`whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition-all ${
            isActive
              ? "bg-white text-slate-900 shadow-lg"
              : "bg-slate-800/70 text-slate-200 hover:bg-slate-800"
          }`}
        >
          {option}
        </button>
      );
    })}
  </div>
);
