export function FaixaTituloPagina({ titulo }: { titulo: string }) {
  return (
    <div className="flex h-25 items-center justify-center bg-muted md:h-45">
      <h1 className="text-center text-headline-sm font-extrabold tracking-[1.5px] uppercase md:text-headline-md">
        {titulo}
      </h1>
    </div>
  )
}
