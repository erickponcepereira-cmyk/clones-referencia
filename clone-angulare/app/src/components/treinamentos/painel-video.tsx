import { TabsContent } from '@/components/ui/tabs'
import { modulosTreinamento } from './dados-treinamentos'

/** Painéis de vídeo: título, descrição e player em moldura (sem mídia externa; miniatura local). */
export function PainelVideo() {
  return (
    <>
      {modulosTreinamento.map((m) => (
        <TabsContent key={m.id} value={String(m.id)} className="min-w-0 px-16 py-0">
          <p className="text-lg leading-snug font-semibold min-[600px]:text-3xl min-[600px]:leading-9 min-[600px]:font-normal">{m.tituloVideo}</p>
          <p className="mt-3 text-base text-muted-foreground min-[600px]:text-lg min-[600px]:leading-7">{m.descricao}</p>
          <iframe
            title={`Player de vídeo: ${m.tituloVideo}`}
            srcDoc="<body style='margin:0;height:100vh;display:grid;place-items:center;background:#e5e7eb'><div style='width:64px;height:64px;border-radius:50%;background:#4f46e5'></div></body>"
            className="mt-6 min-[600px]:mt-9 block h-124.5 w-full max-w-232.75 rounded-lg border-2 border-foreground bg-muted"
          />
        </TabsContent>
      ))}
    </>
  )
}
