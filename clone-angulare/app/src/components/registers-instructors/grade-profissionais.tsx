import { useMemo } from 'react'
import { Pencil } from 'lucide-react'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { DataGrid, type ColunaGrid } from '@/components/compartilhados/data-grid'
import type { Profissional } from './profissionais'

const truncado = (t: string) => <span className="block max-w-40 truncate">{t || '-'}</span>

interface Props {
  linhas: Profissional[]
  filtro: string
}

/** R4e: grade de profissionais (C19) com seleção, foto, textos truncados e coluna de ações. */
export function GradeProfissionais({ linhas, filtro }: Props) {
  const visiveis = useMemo(() => {
    const q = filtro.trim().toLowerCase()
    if (!q) return linhas
    return linhas.filter((l) => [l.apelido, l.nome, l.sobrenome, l.unidades, l.atividades, l.descricao].join(' ').toLowerCase().includes(q))
  }, [linhas, filtro])

  const colunas: ColunaGrid<Profissional>[] = [
    {
      id: 'sel',
      titulo: '',
      largura: 120,
      fixa: true,
      valor: () => '',
      celula: () => <input type="checkbox" aria-label="Selecionar linha" className="size-4" />,
    },
    {
      id: 'ativo',
      titulo: 'Ativo / Id',
      largura: 155,
      valor: (l) => l.id,
      celula: (l) => (
        <span className="flex items-center gap-2">
          <input type="checkbox" checked={l.ativo} readOnly disabled className="size-4" />
          {l.id}
        </span>
      ),
    },
    {
      id: 'foto',
      titulo: 'Foto',
      largura: 124,
      valor: (l) => (l.foto ? 1 : 0),
      celula: (l) =>
        l.foto ? (
          <Avatar className="size-9" role="img" aria-label="Foto do profissional">
            <AvatarFallback>{l.nome.slice(0, 1)}</AvatarFallback>
          </Avatar>
        ) : (
          '-'
        ),
    },
    { id: 'apelido', titulo: 'Apelido', largura: 155, valor: (l) => l.apelido },
    { id: 'nome', titulo: 'Nome', largura: 140, valor: (l) => l.nome },
    { id: 'sobrenome', titulo: 'Sobrenome', largura: 175, valor: (l) => l.sobrenome, celula: (l) => l.sobrenome || '-' },
    { id: 'unidades', titulo: 'Unidades', largura: 200, valor: (l) => l.unidades, celula: (l) => truncado(l.unidades) },
    { id: 'atividades', titulo: 'Atividades', largura: 200, valor: (l) => l.atividades, celula: (l) => truncado(l.atividades) },
    { id: 'descricao', titulo: 'Descrição curta', largura: 200, valor: (l) => l.descricao, celula: (l) => truncado(l.descricao) },
    {
      id: 'acoes',
      titulo: 'Ações',
      largura: 100,
      valor: () => '',
      celula: () => (
        <Button variant="outline" size="sm" className="h-6.5 w-21 gap-1 px-2 text-xs" aria-label="Ações da linha">
          <Pencil className="size-3" /> Editar
        </Button>
      ),
    },
  ]

  return (
    <DataGrid
      colunas={colunas}
      linhas={visiveis}
      chave={(l) => l.id}
      rodape={<span className="block text-right">Linhas: {visiveis.length}</span>}
      vazio="Nenhum profissional encontrado"
    />
  )
}
