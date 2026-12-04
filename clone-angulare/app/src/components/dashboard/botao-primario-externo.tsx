import { ArrowUpRight } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface Props {
  rotulo: string
  url: string
}

/** Botão primário de link externo (altura 40) com seta. */
export function BotaoPrimarioExterno({ rotulo, url }: Props) {
  return (
    <Button asChild className="h-10 gap-2 px-4 shadow-raised">
      <a href={url} target="_blank" rel="noopener noreferrer">
        {rotulo}
        <ArrowUpRight className="size-4" />
      </a>
    </Button>
  )
}
