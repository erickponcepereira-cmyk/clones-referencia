export function SeloPasso({ n }: { n: string }) {
  return (
    <button
      type="button"
      className="flex size-8.5 shrink-0 cursor-default items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-foreground"
    >
      {n}
    </button>
  )
}
