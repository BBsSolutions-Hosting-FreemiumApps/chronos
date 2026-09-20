import type { CalendarDay } from '@/lib/calendar'
import { CalendarGrid } from './calendar-grid'

interface DateSelectionPanelProps {
  monthTitle: string
  weeks: CalendarDay[][]
  selectedDate: Date
  onSelectDate: (date: Date) => void
  onPrevMonth: () => void
  onNextMonth: () => void
}

export function DateSelectionPanel({
  monthTitle,
  weeks,
  selectedDate,
  onSelectDate,
  onPrevMonth,
  onNextMonth,
}: DateSelectionPanelProps) {
  return (
    <div className="flex w-full flex-col gap-8 lg:flex-1">
      <div className="flex flex-col gap-4">
        <p className="font-mono text-xs font-semibold text-muted-foreground">
          GRATIS 1-OP-1 BOUWSESSIE · CLAUDE CODE + V0
        </p>
        <h1 className="text-balance text-4xl font-bold leading-[1.05] text-foreground sm:text-5xl lg:text-[54px]">
          Rapid Prototyping met AI
        </h1>
        <p className="max-w-xl text-pretty leading-relaxed text-muted-foreground">
          Samen bouwen we jouw idee in 1-2 uur. Volledig gratis te boeken, achteraf doneren via Ko-fi als het
          waardevol was.
        </p>
      </div>

      <div className="w-full max-w-[460px] rounded-lg border border-border bg-card p-6 shadow-2xl shadow-black/40">
        <div className="flex items-center justify-between gap-4">
          <div className="flex flex-col gap-1">
            <h2 className="text-[22px] font-normal text-foreground">{monthTitle}</h2>
            <p className="font-mono text-xs text-muted-foreground">EUROPE/AMSTERDAM</p>
          </div>
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onPrevMonth}
              aria-label="Vorige maand"
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-sm border border-border text-foreground transition-colors hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card"
            >
              <img src="/figma/chevron-left.svg" alt="" className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={onNextMonth}
              aria-label="Volgende maand"
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-sm border border-border text-foreground transition-colors hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card"
            >
              <img src="/figma/chevron-right.svg" alt="" className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        <CalendarGrid weeks={weeks} selectedDate={selectedDate} onSelectDate={onSelectDate} />

        <div className="mt-4 flex items-center gap-6 font-mono text-xs">
          <span className="text-muted-foreground">
            <span aria-hidden="true">{'■ '}</span>
            GESELECTEERD
          </span>
          <span className="text-subtle">
            <span aria-hidden="true">{'□ '}</span>
            NIET BESCHIKBAAR
          </span>
        </div>
      </div>
    </div>
  )
}
