export function isoDate(date: Date): string {
  return date.toISOString().slice(0, 10);
}

/** 2026-03-15 -> "15 Mar 2026" */
export function displayDate(date: Date): string {
  return date.toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  });
}
