export function formatDate(date: string): string {
  return new Date(`${date}T00:00:00`).toLocaleDateString("hu-HU", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export function filterByDateRange<T extends { date: string }>(
  data: T[],
  startDate: string,
  endDate: string,
): T[] {
  return data.filter(
    (item) => item.date >= startDate && item.date <= endDate,
  );
}