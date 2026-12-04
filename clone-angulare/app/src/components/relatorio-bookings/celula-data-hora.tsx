/** Célula de data e hora `dd/mm/aaaa, hh:mm`; traço se vazia. */
export function CelulaDataHora({ valor }: { valor?: string | null }) {
  return <span className="tabular-nums">{valor || '-'}</span>
}
