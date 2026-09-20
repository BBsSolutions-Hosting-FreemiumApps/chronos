import { cn } from '@/lib/utils'
import { WEEKDAY_LABELS, isSameDay, type CalendarDay } from '@/lib/calendar'

interface CalendarGridProps {
  weeks: CalendarDay[][]
  selectedDate: Date
  onSelectDate: (date: Date) => void
}

export function CalendarGrid({ weeks, selectedDate, onSelectDate }: CalendarGridProps) {
  return (
    <div className="mt-6 flex flex-col gap-2">
      <div className="grid grid-cols-7 gap-2">
        {WEEKDAY_LABELS.map((label) => (
          <span key={label} className="flex h-4 items-center justify-center font-mono text-xs text-subtle">
            {label}
          </span>
        ))}
      </div>
      <div className="flex flex-col gap-2">
        {weeks.map((week) => (
          <div key={week[0].date.toISOString()} className="grid grid-cols-7 gap-2">
            {week.map((cell) => {
              if (!cell.inCurrentMonth) {
                return <span key={cell.date.toISOString()} aria-hidden="true" className="h-11" />
              }

              const selected = isSameDay(cell.date, selectedDate)

              return (
                <button
                  key={cell.date.toISOString()}
                  type="button"
                  disabled={!cell.isAvailable}
                  onClick={() => onSelectDate(cell.date)}
                  aria-pressed={selected}
                  className={cn(
                    'flex h-11 cursor-pointer items-center justify-center rounded-sm border font-mono text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card disabled:cursor-not-allowed',
                    selected
                      ? 'border-primary bg-primary text-primary-foreground'
                      : cell.isAvailable
                        ? 'border-border text-foreground hover:border-input'
                        : 'border-transparent text-subtle',
                  )}
                >
                  {cell.day}
                </button>
              )
            })}
          </div>
        ))}
      </div>
    </div>
  )
}
