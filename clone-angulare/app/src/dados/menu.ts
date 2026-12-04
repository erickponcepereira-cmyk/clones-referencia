import type { AbaModulo, ItemMenu } from './tipos'

export const LIMITE_ABAS = 12

const rotaDaAba = (tab: string) => `/?tab-active=${tab}`

/** As 11 áreas do menu, na ordem do original: duas ações rápidas, separador e as demais. */
export const itensMenu: ItemMenu[] = [
  { id: 'agendar', rotulo: 'Agendar', icone: 'reservas', tab: 'session', rota: rotaDaAba('session'), bloqueado: false, grupoSecundario: false },
  { id: 'vender', rotulo: 'Vender', icone: 'vender', tab: 'pdv', rota: rotaDaAba('pdv'), bloqueado: false, grupoSecundario: false },
  { id: 'dashboard', rotulo: 'Painel', icone: 'painel', tab: null, rota: '/', bloqueado: false, grupoSecundario: true },
  { id: 'clientes', rotulo: 'Clientes', icone: 'clientes', tab: 'clients-hub', rota: rotaDaAba('clients-hub'), bloqueado: false, grupoSecundario: true },
  { id: 'vendas', rotulo: 'Vendas', icone: 'vendas', tab: 'sales-hub', rota: rotaDaAba('sales-hub'), bloqueado: false, grupoSecundario: true },
  { id: 'financeiro', rotulo: 'Financeiro', icone: 'financeiro', tab: 'financial-hub', rota: rotaDaAba('financial-hub'), bloqueado: false, grupoSecundario: true },
  { id: 'cadastros', rotulo: 'Cadastros', icone: 'cadastros', tab: 'registers-hub', rota: rotaDaAba('registers-hub'), bloqueado: false, grupoSecundario: true },
  { id: 'relatorios', rotulo: 'Relatórios', icone: 'relatorios', tab: 'reports', rota: rotaDaAba('reports'), bloqueado: false, grupoSecundario: true },
  { id: 'marketing', rotulo: 'Marketing', icone: 'marketing', tab: null, rota: null, bloqueado: true, grupoSecundario: true },
  { id: 'treinamentos', rotulo: 'Treinamentos', icone: 'treinos', tab: 'video-page', rota: rotaDaAba('video-page'), bloqueado: false, grupoSecundario: true },
  { id: 'integracoes', rotulo: 'Integrações', icone: 'integracoes', tab: 'integrations-hub', rota: rotaDaAba('integrations-hub'), bloqueado: false, grupoSecundario: true },
]

/** Rótulo e ícone de cada tela aberta por tab-active (também as que não estão no menu). */
export const telasPorAba: Record<string, { rotulo: string; icone: AbaModulo['icone'] }> = {
  'session': { rotulo: 'Agenda de Sessões', icone: 'reservas' },
  'pdv': { rotulo: 'Vender', icone: 'vender' },
  'clients-hub': { rotulo: 'Clientes', icone: 'clientes' },
  'sales-hub': { rotulo: 'Vendas', icone: 'vendas' },
  'financial-hub': { rotulo: 'Financeiro', icone: 'financeiro' },
  'registers-hub': { rotulo: 'Cadastros', icone: 'cadastros' },
  'reports': { rotulo: 'Relatórios', icone: 'relatorios' },
  'video-page': { rotulo: 'Treinamentos', icone: 'treinos' },
  'integrations-hub': { rotulo: 'Integrações', icone: 'integracoes' },
  'crm-page': { rotulo: 'CRM', icone: 'clientes' },
  'users-add': { rotulo: 'Novo cadastro', icone: 'clientes' },
  'users-prospecto': { rotulo: 'Cadastro de prospecto', icone: 'clientes' },
  'report-prospects': { rotulo: 'Prospectos', icone: 'relatorios' },
  'financial-instructor-payments': { rotulo: 'Planos de remuneração', icone: 'financeiro' },
  'registers-instructors': { rotulo: 'Profissionais', icone: 'cadastros' },
  'registers-recurrences-page': { rotulo: 'Recorrências', icone: 'cadastros' },
  'registers-autobooks': { rotulo: 'Turmas', icone: 'cadastros' },
  'registers-permissions': { rotulo: 'Permissões', icone: 'cadastros' },
  'operations-auditibility': { rotulo: 'Auditoria', icone: 'vendas' },
  'operations-all-subscriptions': { rotulo: 'Todas as assinaturas', icone: 'vendas' },
  'reports-hub-sessions-debit': { rotulo: 'Reservas pendentes de pagamento', icone: 'relatorios' },
  'reports-hub-sessions-retention': { rotulo: 'Retenção', icone: 'relatorios' },
  'reports-hub-sessions-returning': { rotulo: 'Retorno', icone: 'relatorios' },
  'reports-hub-sessions-general': { rotulo: 'Relatório de ocupação', icone: 'relatorios' },
  'reports-hub-sessions-evolutive': { rotulo: 'Ocupação evolutiva', icone: 'relatorios' },
  'reports-hub-sessions-details': { rotulo: 'Detalhes de sessões', icone: 'relatorios' },
  'reports-hub-sessions-bookings': { rotulo: 'Agendamentos', icone: 'relatorios' },
  'reports-hub-sessions-rankings': { rotulo: 'Rankings', icone: 'relatorios' },
  'reports-hub-sessions-heatmap': { rotulo: 'Heatmap', icone: 'relatorios' },
}

export const abaDoPainel: AbaModulo = { id: 'dashboard', rotulo: 'Dashboard', rota: '/', icone: 'painel' }
export const abaDeBeneficios: AbaModulo = { id: 'registers__benefits', rotulo: 'Gestão de benefícios', rota: '/registers/benefits', icone: 'cadastros' }

/** Aba de uma tela aberta por tab-active; undefined se o nome não existe. */
export function abaDaTela(tab: string): AbaModulo | undefined {
  const tela = telasPorAba[tab]
  return tela ? { id: tab, rotulo: tela.rotulo, rota: rotaDaAba(tab), icone: tela.icone } : undefined
}

/** Módulos do menu que viram aba: só os que têm rota. */
export const modulosComRota: AbaModulo[] = itensMenu
  .filter((i) => i.rota !== null)
  .map((i) => ({ id: i.tab ?? i.id, rotulo: i.rotulo, rota: i.rota as string, icone: i.icone }))
