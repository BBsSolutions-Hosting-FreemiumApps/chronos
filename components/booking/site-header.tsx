export function SiteHeader() {
  return (
    <header className="flex h-10 w-full items-center justify-between">
      <div className="flex items-center gap-2.5">
        <span className="h-3.5 w-3.5 rounded-[2px] bg-foreground" aria-hidden="true" />
        <span className="font-mono text-sm font-bold tracking-tight text-foreground">PAIR/BUILD</span>
      </div>
      <p className="font-mono text-xs text-muted-foreground">
        <span aria-hidden="true">{'● '}</span>
        BESCHIKBAAR VOOR 3 SESSIES
      </p>
    </header>
  )
}
