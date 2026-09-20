import { BookingExperience } from '@/components/booking/booking-experience'
import { SiteHeader } from '@/components/booking/site-header'

export default function Page() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-[1440px] flex-col gap-12 px-6 py-12 sm:px-12 lg:px-18">
      <SiteHeader />
      <BookingExperience />
    </main>
  )
}
