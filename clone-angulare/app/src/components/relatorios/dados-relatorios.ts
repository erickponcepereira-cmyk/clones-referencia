import {
  Activity, BarChart3, Calendar, CalendarCheck, CalendarX, ChartLine, Clock, CreditCard, DollarSign, FileText,
  Gift, Layers, ListChecks, MessageSquare, PieChart, Receipt, ShoppingCart, Star, ThumbsDown, ThumbsUp, TrendingUp,
  Trophy, UserCheck, UserMinus, UserPlus, Users, Wallet, type LucideIcon,
} from 'lucide-react'

export interface ItemRelatorio {
  id: string
  titulo: string
  descricao: string
  icone: LucideIcon
  liberado: boolean
}

export interface CategoriaRelatorio {
  id: string
  titulo: string
  icone: LucideIcon
  coluna: 1 | 2 | 3
  /** Ordem de empilhamento no celular (1 coluna). */
  ordem: number
  itens: ItemRelatorio[]
}

let seq = 0
const it = (titulo: string, descricao: string, icone: LucideIcon, liberado = false): ItemRelatorio => ({
  id: `rel-${++seq}`, titulo, descricao, icone, liberado,
})

/** Fixture local: 7 categorias, 48 itens (11+5+10+4+12+4+2), textos genéricos e sintéticos. */
export const categoriasRelatorio: CategoriaRelatorio[] = [
  {
    id: 'a', titulo: 'Categoria A', icone: Users, coluna: 1, ordem: 1,
    itens: [
      it('Relatório A1', 'Descrição curta do relatório A1, com uma linha.', UserPlus, true),
      it('Relatório A2', 'Descrição do relatório A2 em duas linhas, com um pouco mais de texto para ocupar o espaço.', Users),
      it('Relatório A3', 'Descrição do relatório A3 com tamanho intermediário para a lista.', UserCheck),
      it('Relatório A4', 'Descrição do relatório A4 em duas linhas, incluindo um texto de apoio um pouco mais longo.', FileText),
      it('Relatório A5', 'Descrição do relatório A5 com tamanho intermediário.', Calendar),
      it('Relatório A6', 'Descrição do relatório A6.', Gift),
      it('Relatório A7', 'Descrição do relatório A7 em duas linhas, com texto de apoio para simular o tamanho real.', Trophy),
      it('Relatório A8', 'Descrição do relatório A8 em duas linhas, com texto de apoio para simular o tamanho real.', CalendarCheck),
      it('Relatório A9', 'Descrição do relatório A9 em duas linhas, com texto de apoio para simular o tamanho real.', Layers),
      it('Relatório A10', 'Descrição do relatório A10 em duas linhas, com texto de apoio para simular o tamanho real.', ListChecks),
      it('Relatório A11', 'Descrição do relatório A11 em duas linhas, com texto de apoio para simular o tamanho real.', Activity),
    ],
  },
  {
    id: 'b', titulo: 'Categoria B', icone: TrendingUp, coluna: 1, ordem: 2,
    itens: [
      it('Relatório B1', 'Descrição do relatório B1 em duas linhas, com texto de apoio para simular o tamanho real.', UserMinus),
      it('Relatório B2', 'Descrição do relatório B2 em duas linhas, com texto de apoio para simular o tamanho real.', DollarSign),
      it('Relatório B3', 'Descrição do relatório B3 em duas linhas, com texto de apoio para simular o tamanho real.', Clock),
      it('Relatório B4', 'Descrição do relatório B4 em duas linhas, com texto de apoio para simular o tamanho real.', CalendarCheck),
      it('Relatório B5', 'Descrição do relatório B5 em duas linhas, com texto de apoio para simular o tamanho real.', BarChart3),
    ],
  },
  {
    id: 'c', titulo: 'Categoria C', icone: ShoppingCart, coluna: 2, ordem: 3,
    itens: [
      it('Relatório C1', 'Descrição do relatório C1.', Receipt),
      it('Relatório C2', 'Descrição do relatório C2.', ShoppingCart),
      it('Relatório C3', 'Descrição do relatório C3 em duas linhas, com texto de apoio para simular o tamanho real.', Gift),
      it('Relatório C4', 'Descrição do relatório C4.', CreditCard),
      it('Relatório C5', 'Descrição do relatório C5.', Layers),
      it('Relatório C6', 'Descrição do relatório C6.', PieChart),
      it('Relatório C7', 'Descrição do relatório C7 em duas linhas, com texto de apoio para simular o tamanho real.', ChartLine),
      it('Relatório C8', 'Descrição do relatório C8 em duas linhas, com texto de apoio para simular o tamanho real.', Users),
      it('Relatório C9', 'Descrição do relatório C9 em duas linhas, com texto de apoio para simular o tamanho real.', FileText),
      it('Relatório C10', 'Descrição do relatório C10 em três linhas, com texto de apoio bem mais longo para simular o tamanho real de uma descrição extensa.', DollarSign),
    ],
  },
  {
    id: 'd', titulo: 'Categoria D', icone: Wallet, coluna: 2, ordem: 4,
    itens: [
      it('Relatório D1', 'Descrição do relatório D1.', Wallet),
      it('Relatório D2', 'Descrição do relatório D2.', Receipt),
      it('Relatório D3', 'Descrição do relatório D3.', BarChart3),
      it('Relatório D4', 'Descrição do relatório D4 em duas linhas, com texto de apoio para simular o tamanho real.', DollarSign),
    ],
  },
  {
    id: 'e', titulo: 'Categoria E', icone: CalendarCheck, coluna: 3, ordem: 5,
    itens: [
      ['Relatório E1', 'Descrição do relatório E1.', Users],
      ['Relatório E2', 'Descrição do relatório E2.', UserCheck],
      ['Relatório E3', 'Descrição do relatório E3.', PieChart],
      ['Relatório E4', 'Descrição do relatório E4 em duas linhas, com texto de apoio para simular o tamanho real.', ChartLine],
      ['Relatório E5', 'Descrição do relatório E5.', FileText],
      ['Relatório E6', 'Descrição do relatório E6.', Calendar],
      ['Relatório E7', 'Descrição do relatório E7.', CalendarX],
      ['Relatório E8', 'Descrição do relatório E8.', CalendarX],
      ['Relatório E9', 'Descrição do relatório E9.', Trophy],
      ['Relatório E10', 'Descrição do relatório E10.', Activity],
      ['Relatório E11', 'Descrição do relatório E11 em duas linhas, com texto de apoio para simular o tamanho real.', Clock],
      ['Relatório E12', 'Descrição do relatório E12 em duas linhas, com texto de apoio para simular o tamanho real.', Users],
    ].map(([t, d, i]) => it(t as string, d as string, i as LucideIcon, true)),
  },
  {
    id: 'f', titulo: 'Categoria F', icone: Star, coluna: 3, ordem: 6,
    itens: [
      ['Relatório F1', 'Descrição do relatório F1 em duas linhas, com texto de apoio para simular o tamanho real.', Star],
      ['Relatório F2', 'Descrição do relatório F2.', ThumbsUp],
      ['Relatório F3', 'Descrição do relatório F3.', ThumbsDown],
      ['Relatório F4', 'Descrição do relatório F4.', MessageSquare],
    ].map(([t, d, i]) => it(t as string, d as string, i as LucideIcon, true)),
  },
  {
    id: 'g', titulo: 'Categoria G', icone: UserCheck, coluna: 3, ordem: 7,
    itens: [
      it('Relatório G1', 'Descrição do relatório G1.', Wallet),
      it('Relatório G2', 'Descrição do relatório G2.', Receipt),
    ],
  },
]
