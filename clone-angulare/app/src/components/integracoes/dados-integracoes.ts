import {
  CalendarCheck, ClipboardList, Cpu, DoorOpen, Dumbbell, History, MessageSquareHeart, Receipt, SlidersHorizontal,
  Ticket, Video, Webhook, Workflow, Network, Landmark,
  type LucideIcon,
} from 'lucide-react'

export interface ItemIntegracao {
  id: string
  titulo: string
  descricao: string
  icone: LucideIcon
  experimental?: boolean
}

export interface SubitemIntegracao {
  id: string
  titulo: string
  descricao: string
  icone: LucideIcon
}

export interface GrupoIntegracao {
  id: string
  titulo: string
  icone: LucideIcon
  coluna: 1 | 2 | 3
  /** Ordem de empilhamento no celular (1 coluna). */
  ordem: number
  itens: ItemIntegracao[]
  /** Grupo de acesso: links de texto em linha em vez de cartões. */
  subitens?: SubitemIntegracao[]
}

/** Fixture local: 6 grupos, 10 itens (1+1+3+1+1+3), 5 com selo experimental; textos genéricos. */
export const gruposIntegracao: GrupoIntegracao[] = [
  {
    id: 'pesquisa', titulo: 'Pesquisa e satisfação', icone: MessageSquareHeart, coluna: 1, ordem: 1,
    itens: [{ id: 'pesquisa-nps', titulo: 'Pesquisa NPS', icone: ClipboardList, descricao: 'Envia pesquisa de satisfação por e-mail após cada sessão e importa as respostas para o painel.' }],
  },
  {
    id: 'online', titulo: 'Sessões online', icone: Video, coluna: 1, ordem: 4,
    itens: [{ id: 'video', titulo: 'Videoconferência', icone: Video, descricao: 'Conecte contas de videoconferência por unidade para criar e transmitir sessões online automaticamente.' }],
  },
  {
    id: 'agregadores', titulo: 'Agregadores', icone: Network, coluna: 2, ordem: 2,
    itens: [
      { id: 'agregador-a', titulo: 'Agregador A', icone: Dumbbell, experimental: true, descricao: 'Conecta unidades e atividades à plataforma parceira; os avisos automáticos de check-in e reserva são criados manualmente em cada linha.' },
      { id: 'agregador-b', titulo: 'Agregador B', icone: Ticket, experimental: true, descricao: 'Conecta unidades e atividades à plataforma parceira; tokens, planos e avisos automáticos de reserva.' },
      { id: 'agregador-c', titulo: 'Agregador C', icone: CalendarCheck, experimental: true, descricao: 'Configura unidades como locais parceiros, registra o parceiro e sincroniza presenças.' },
    ],
  },
  {
    id: 'erp', titulo: 'ERPs e financeiro', icone: Landmark, coluna: 2, ordem: 5,
    itens: [{ id: 'erp-fiscal', titulo: 'ERP fiscal', icone: Receipt, experimental: true, descricao: 'Integração fiscal de notas de serviço e produto; credenciais e parâmetros fiscais por unidade.' }],
  },
  {
    id: 'api', titulo: 'Webhooks e API', icone: Workflow, coluna: 3, ordem: 3,
    itens: [{ id: 'webhooks', titulo: 'Webhooks', icone: Webhook, experimental: true, descricao: 'Gerencie aplicativos, webhooks e o histórico de entregas.' }],
  },
  {
    id: 'acesso', titulo: 'Catraca e acesso facial', icone: Cpu, coluna: 3, ordem: 6,
    itens: [],
    subitens: [
      { id: 'acesso-config', titulo: 'Configuração', icone: SlidersHorizontal, descricao: 'Ativar o controle de acesso e definir a janela de liberação' },
      { id: 'acesso-dispositivos', titulo: 'Dispositivos', icone: DoorOpen, descricao: 'Cadastrar catracas e leitores faciais' },
      { id: 'acesso-historico', titulo: 'Histórico de acessos', icone: History, descricao: 'Entradas e tentativas, com filtros' },
    ],
  },
]
