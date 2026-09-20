import type { ChangeEvent } from 'react'
import { cn } from '@/lib/utils'
import type { TimeSlot } from '@/lib/calendar'

interface SessionDetailsPanelProps {
  formattedDate: string
  duration: '1' | '2'
  onDurationChange: (duration: '1' | '2') => void
  timeSlots: TimeSlot[]
  selectedTime: string
  onSelectTime: (time: string) => void
  name: string
  email: string
  onNameChange: (event: ChangeEvent<HTMLInputElement>) => void
  onEmailChange: (event: ChangeEvent<HTMLInputElement>) => void
  onSubmit: () => void
  isSubmitted: boolean
}

const interactiveRing =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card'

export function SessionDetailsPanel({
  formattedDate,
  duration,
  onDurationChange,
  timeSlots,
  selectedTime,
  onSelectTime,
  name,
  email,
  onNameChange,
  onEmailChange,
  onSubmit,
  isSubmitted,
}: SessionDetailsPanelProps) {
  const canSubmit = name.trim().length > 0 && email.trim().length > 0

  return (
    <div className="flex w-full flex-col gap-8 rounded-lg border border-border bg-card p-8 shadow-2xl shadow-black/40 lg:w-[520px] lg:shrink-0">
      <div className="flex items-center justify-between gap-4">
        <div className="flex flex-col gap-1">
          <p className="font-mono text-xs text-subtle">GESELECTEERDE DATUM</p>
          <h2 className="text-[22px] font-normal text-foreground">{formattedDate}</h2>
        </div>
        <span className="shrink-0 whitespace-nowrap rounded-sm border border-border bg-muted px-2.5 py-1.5 font-mono text-xs text-muted-foreground">
          STAP 2/2
        </span>
      </div>

      <div className="h-px w-full bg-border" aria-hidden="true" />

      <div className="flex flex-col gap-2.5">
        <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Duur</p>
        <div className="flex gap-2.5">
          <button
            type="button"
            onClick={() => onDurationChange('1')}
            aria-pressed={duration === '1'}
            className={cn(
              'flex h-11 flex-1 cursor-pointer items-center justify-center rounded-sm font-mono text-sm font-normal transition-colors',
              interactiveRing,
              duration === '1'
                ? 'bg-primary font-semibold text-primary-foreground'
                : 'border border-input text-foreground hover:bg-secondary',
            )}
          >
            1 uur
          </button>
          <button
            type="button"
            onClick={() => onDurationChange('2')}
            aria-pressed={duration === '2'}
            className={cn(
              'flex h-11 flex-1 cursor-pointer items-center justify-center rounded-sm font-mono text-sm font-normal transition-colors',
              interactiveRing,
              duration === '2'
                ? 'bg-primary font-semibold text-primary-foreground'
                : 'border border-input text-foreground hover:bg-secondary',
            )}
          >
            2 uur
          </button>
        </div>
      </div>

      <div className="flex flex-col gap-2.5">
        <div className="flex items-center justify-between gap-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Beschikbare tijden</p>
          <p className="font-mono text-xs text-subtle">15:00—19:00</p>
        </div>
        <div className="flex gap-2.5">
          {timeSlots.map((slot) => {
            const selected = slot.time === selectedTime
            return (
              <button
                key={slot.time}
                type="button"
                disabled={!slot.available}
                onClick={() => onSelectTime(slot.time)}
                aria-pressed={selected}
                className={cn(
                  'flex h-12 flex-1 cursor-pointer items-center justify-center rounded-sm border font-mono text-sm font-semibold transition-colors disabled:cursor-not-allowed',
                  interactiveRing,
                  selected
                    ? 'border-primary bg-primary text-primary-foreground'
                    : slot.available
                      ? 'border-input text-foreground hover:bg-secondary'
                      : 'border-border bg-muted text-subtle',
                )}
              >
                {slot.time}
              </button>
            )
          })}
        </div>
      </div>

      <form
        className="flex flex-col gap-4"
        onSubmit={(event) => {
          event.preventDefault()
          onSubmit()
        }}
      >
        <div className="flex flex-col gap-2.5">
          <label htmlFor="booking-name" className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            Naam
          </label>
          <input
            id="booking-name"
            type="text"
            required
            value={name}
            onChange={onNameChange}
            placeholder="Jouw naam"
            className={cn(
              'h-13 rounded-sm border border-input bg-transparent px-4 text-base text-foreground placeholder:text-subtle',
              interactiveRing,
              'focus-visible:ring-offset-0 focus-visible:border-foreground',
            )}
          />
        </div>

        <div className="flex flex-col gap-2.5">
          <label htmlFor="booking-email" className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            E-mailadres
          </label>
          <input
            id="booking-email"
            type="email"
            required
            value={email}
            onChange={onEmailChange}
            placeholder="naam@voorbeeld.nl"
            className={cn(
              'h-13 rounded-sm border border-input bg-transparent px-4 text-base text-foreground placeholder:text-subtle',
              interactiveRing,
              'focus-visible:ring-offset-0 focus-visible:border-foreground',
            )}
          />
        </div>

        {isSubmitted ? (
          <div className="flex flex-col items-center gap-1 rounded-sm border border-border bg-muted px-4 py-4 text-center">
            <p className="text-sm font-semibold text-foreground">Sessie aangevraagd!</p>
            <p className="font-mono text-xs text-subtle">We sturen een bevestiging naar {email}</p>
          </div>
        ) : (
          <>
            <button
              type="submit"
              disabled={!canSubmit}
              className={cn(
                'flex h-[58px] cursor-pointer items-center justify-center gap-2.5 rounded-sm bg-gradient-to-r from-accent-from to-accent-to text-base font-bold text-primary-foreground transition-opacity disabled:cursor-not-allowed disabled:opacity-50',
                interactiveRing,
              )}
            >
              <img src="/figma/heart.svg" alt="" className="h-5 w-5" />
              Boek sessie &amp; Steun via Ko-fi
            </button>
            <p className="text-center font-mono text-xs text-subtle">GRATIS BOEKEN · GEEN BETAALGEGEVENS NODIG</p>
          </>
        )}
      </form>
    </div>
  )
}
