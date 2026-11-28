interface DateFiltersProps {
  startDate: string;
  endDate: string;
  onStartDateChange: (value: string) => void;
  onEndDateChange: (value: string) => void;
  onApply: () => void;
}

export function DateFilters({
  startDate,
  endDate,
  onStartDateChange,
  onEndDateChange,
  onApply,
}: DateFiltersProps) {
  return (
    <div className="date-filters">
      <label>
        Kezdődátum
        <input
          type="date"
          value={startDate}
          onChange={(event) => onStartDateChange(event.target.value)}
        />
      </label>

      <label>
        Végdátum
        <input
          type="date"
          value={endDate}
          onChange={(event) => onEndDateChange(event.target.value)}
        />
      </label>

      <button onClick={onApply}>Lekérdezés</button>
    </div>
  );
}