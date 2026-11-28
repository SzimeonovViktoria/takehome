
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
    <div className="weather-section">
      <div className="weather-date-grid">
        <label className="weather-field">
          <span>KEZDŐDÁTUM</span>
          <input
            type="date"
            value={startDate}
            onChange={(event) => onStartDateChange(event.target.value)}
          />
        </label>

        <label className="weather-field">
          <span>VÉGDÁTUM</span>
          <input
            type="date"
            value={endDate}
            onChange={(event) => onEndDateChange(event.target.value)}
          />
        </label>
      </div>

      <button className="weather-apply-button" onClick={onApply}>
        Lekérdezés
      </button>
    </div>
  );
}
