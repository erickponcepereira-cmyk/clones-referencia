import { Badge } from '@/components/ui/badge'

export function SeloPromocional({ rotulo }: { rotulo: string }) {
  return (
    <Badge
      variant="destructive"
      className="absolute -top-2.5 left-9.5 h-6.5 bg-destructive px-3 text-xs font-bold tracking-wide text-white uppercase md:text-[13px] dark:bg-destructive"
    >
      {rotulo}
    </Badge>
  )
}
