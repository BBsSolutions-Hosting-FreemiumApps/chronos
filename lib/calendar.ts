export const WEEKDAY_LABELS = ['MA', 'DI', 'WO', 'DO', 'VR', 'ZA', 'ZO'] as const

const FULL_WEEKDAYS = ['zondag', 'maandag', 'dinsdag', 'woensdag', 'donderdag', 'vrijdag', 'zaterdag']

const FULL_MONTHS = [
  'januari',
  'februari',
  'maart',
  'april',
  'mei',
  'juni',
  'juli',
  'augustus',
  'september',
  'oktober',
  'november',
  'december',
]

export interface CalendarDay {
  date: Date
  day: number
  inCurrentMonth: boolean
  isAvailable: boolean
}

export interface TimeSlot {
  time: string
  available: boolean
}

export const DEFAULT_TIME_SLOTS: TimeSlot[] = [
  { time: '15:30', available: true },
  { time: '16:00', available: false },
  { time: '17:00', available: true },
  { time: '18:30', available: true },
]

/**
 * Day-of-month numbers that are already booked out, matching the reference design's sparse
 * "partially booked" pattern. Applied by day-of-month (not a specific date) so every month
 * navigated to shows a consistent handful of unavailable slots.
 */
const BOOKED_DAY_NUMBERS = new Set([1, 2, 9, 22, 31])

function isBeforeToday(date: Date, today: Date) {
  const d = new Date(date.getFullYear(), date.getMonth(), date.getDate()).getTime()
  const t = new Date(today.getFullYear(), today.getMonth(), today.getDate()).getTime()
  return d < t
}

/** Builds a Monday-first month grid, padded to full weeks with adjacent-month placeholders. */
export function getMonthGrid(year: number, month: number, today: Date = new Date()): CalendarDay[][] {
  const firstOfMonth = new Date(year, month, 1)
  const firstWeekday = (firstOfMonth.getDay() + 6) % 7
  const daysInMonth = new Date(year, month + 1, 0).getDate()
  const daysInPrevMonth = new Date(year, month, 0).getDate()

  const cells: CalendarDay[] = []

  for (let i = firstWeekday - 1; i >= 0; i--) {
    const day = daysInPrevMonth - i
    cells.push({ date: new Date(year, month - 1, day), day, inCurrentMonth: false, isAvailable: false })
  }

  for (let day = 1; day <= daysInMonth; day++) {
    const date = new Date(year, month, day)
    const unavailable = isBeforeToday(date, today) || BOOKED_DAY_NUMBERS.has(day)
    cells.push({ date, day, inCurrentMonth: true, isAvailable: !unavailable })
  }

  let trailingDay = 1
  while (cells.length % 7 !== 0) {
    cells.push({ date: new Date(year, month + 1, trailingDay), day: trailingDay, inCurrentMonth: false, isAvailable: false })
    trailingDay++
  }

  const weeks: CalendarDay[][] = []
  for (let i = 0; i < cells.length; i += 7) {
    weeks.push(cells.slice(i, i + 7))
  }
  return weeks
}

function capitalize(word: string) {
  return `${word.charAt(0).toUpperCase()}${word.slice(1)}`
}

export function formatMonthTitle(year: number, month: number) {
  return `${capitalize(FULL_MONTHS[month])} ${year}`
}

export function formatFullDutchDate(date: Date) {
  const weekday = capitalize(FULL_WEEKDAYS[date.getDay()])
  const month = FULL_MONTHS[date.getMonth()]
  return `${weekday} ${date.getDate()} ${month}`
}

export function isSameDay(a: Date, b: Date) {
  return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate()
}
