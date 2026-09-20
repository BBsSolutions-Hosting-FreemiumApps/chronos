'use client'

import { useMemo, useState } from 'react'
import { DEFAULT_TIME_SLOTS, formatFullDutchDate, formatMonthTitle, getMonthGrid } from '@/lib/calendar'
import { DateSelectionPanel } from './date-selection-panel'
import { SessionDetailsPanel } from './session-details-panel'

const INITIAL_YEAR = 2026
const INITIAL_MONTH = 9 // October (0-indexed)
const INITIAL_DAY = 17

export function BookingExperience() {
  const [viewYear, setViewYear] = useState(INITIAL_YEAR)
  const [viewMonth, setViewMonth] = useState(INITIAL_MONTH)
  const [selectedDate, setSelectedDate] = useState(() => new Date(INITIAL_YEAR, INITIAL_MONTH, INITIAL_DAY))
  const [duration, setDuration] = useState<'1' | '2'>('1')
  const [selectedTime, setSelectedTime] = useState('17:00')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [isSubmitted, setIsSubmitted] = useState(false)

  const weeks = useMemo(() => getMonthGrid(viewYear, viewMonth), [viewYear, viewMonth])
  const monthTitle = useMemo(() => formatMonthTitle(viewYear, viewMonth), [viewYear, viewMonth])
  const formattedDate = useMemo(() => formatFullDutchDate(selectedDate), [selectedDate])

  function goToPrevMonth() {
    if (viewMonth === 0) {
      setViewYear((year) => year - 1)
      setViewMonth(11)
    } else {
      setViewMonth((month) => month - 1)
    }
  }

  function goToNextMonth() {
    if (viewMonth === 11) {
      setViewYear((year) => year + 1)
      setViewMonth(0)
    } else {
      setViewMonth((month) => month + 1)
    }
  }

  return (
    <div className="flex w-full flex-col gap-10 lg:flex-row lg:gap-16">
      <DateSelectionPanel
        monthTitle={monthTitle}
        weeks={weeks}
        selectedDate={selectedDate}
        onSelectDate={(date) => {
          setSelectedDate(date)
          setIsSubmitted(false)
        }}
        onPrevMonth={goToPrevMonth}
        onNextMonth={goToNextMonth}
      />
      <SessionDetailsPanel
        formattedDate={formattedDate}
        duration={duration}
        onDurationChange={setDuration}
        timeSlots={DEFAULT_TIME_SLOTS}
        selectedTime={selectedTime}
        onSelectTime={setSelectedTime}
        name={name}
        email={email}
        onNameChange={(event) => setName(event.target.value)}
        onEmailChange={(event) => setEmail(event.target.value)}
        onSubmit={() => setIsSubmitted(true)}
        isSubmitted={isSubmitted}
      />
    </div>
  )
}
