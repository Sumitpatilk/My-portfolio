export const JOINING_DATE = '2026-02-02'

/**
 * Calculates inclusive months elapsed since the joining date and formats them
 * into a human-readable duration (e.g., "11 Months", "1 Year", "1 Year 2 Months").
 */
export function calculateExperienceDuration(
  startDateIso: string = JOINING_DATE,
  referenceDate: Date = new Date(),
): string {
  const start = new Date(`${startDateIso}T00:00:00`)
  let totalMonths =
    (referenceDate.getFullYear() - start.getFullYear()) * 12 +
    (referenceDate.getMonth() - start.getMonth())

  if (referenceDate.getDate() >= start.getDate()) {
    totalMonths += 1
  }

  totalMonths = Math.max(1, totalMonths)

  if (totalMonths < 12) {
    return `${totalMonths} ${totalMonths === 1 ? 'Month' : 'Months'}`
  }

  const years = Math.floor(totalMonths / 12)
  const remainingMonths = totalMonths % 12
  const yearLabel = `${years} ${years === 1 ? 'Year' : 'Years'}`

  if (remainingMonths === 0) {
    return yearLabel
  }

  const monthLabel = `${remainingMonths} ${remainingMonths === 1 ? 'Month' : 'Months'}`
  return `${yearLabel} ${monthLabel}`
}
