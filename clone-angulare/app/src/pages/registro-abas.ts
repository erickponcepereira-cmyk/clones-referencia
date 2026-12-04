import type { ComponentType } from 'react'
import AgendarPage from '@/pages/agendar'
import VenderPage from '@/pages/vender'
import ClientesPage from '@/pages/clientes'
import VendasPage from '@/pages/vendas'
import FinanceiroPage from '@/pages/financeiro'
import CadastrosPage from '@/pages/cadastros'
import RelatoriosPage from '@/pages/relatorios'
import TreinamentosPage from '@/pages/treinamentos'
import IntegracoesPage from '@/pages/integracoes'
import CrmPagePage from '@/pages/crm-page'
import UsersAddPage from '@/pages/users-add'
import UsersProspectoPage from '@/pages/users-prospecto'
import ReportProspectsPage from '@/pages/report-prospects'
import FinancialInstructorPaymentsPage from '@/pages/financial-instructor-payments'
import RelatorioDebitPage from '@/pages/relatorio-debit'
import RegistersInstructorsPage from '@/pages/registers-instructors'
import RegistersRecurrencesPagePage from '@/pages/registers-recurrences-page'
import RegistersAutobooksPage from '@/pages/registers-autobooks'
import RegistersPermissionsPage from '@/pages/registers-permissions'
import OperationsAuditibilityPage from '@/pages/operations-auditibility'
import OperationsAllSubscriptionsPage from '@/pages/operations-all-subscriptions'
import RelatorioRetentionPage from '@/pages/relatorio-retention'
import RelatorioReturningPage from '@/pages/relatorio-returning'
import RelatorioGeneralPage from '@/pages/relatorio-general'
import RelatorioEvolutivePage from '@/pages/relatorio-evolutive'
import RelatorioDetailsPage from '@/pages/relatorio-details'
import RelatorioBookingsPage from '@/pages/relatorio-bookings'
import RelatorioRankingsPage from '@/pages/relatorio-rankings'
import RelatorioHeatmapPage from '@/pages/relatorio-heatmap'

/** Registro de abas por nome: o parâmetro tab-active da URL escolhe a tela, sem caminhos novos. */
export const registroAbas: Record<string, ComponentType> = {
  'session': AgendarPage,
  'pdv': VenderPage,
  'clients-hub': ClientesPage,
  'sales-hub': VendasPage,
  'financial-hub': FinanceiroPage,
  'registers-hub': CadastrosPage,
  'reports': RelatoriosPage,
  'video-page': TreinamentosPage,
  'integrations-hub': IntegracoesPage,
  'crm-page': CrmPagePage,
  'users-add': UsersAddPage,
  'users-prospecto': UsersProspectoPage,
  'report-prospects': ReportProspectsPage,
  'financial-instructor-payments': FinancialInstructorPaymentsPage,
  'reports-hub-sessions-debit': RelatorioDebitPage,
  'registers-instructors': RegistersInstructorsPage,
  'registers-recurrences-page': RegistersRecurrencesPagePage,
  'registers-autobooks': RegistersAutobooksPage,
  'registers-permissions': RegistersPermissionsPage,
  'operations-auditibility': OperationsAuditibilityPage,
  'operations-all-subscriptions': OperationsAllSubscriptionsPage,
  'reports-hub-sessions-retention': RelatorioRetentionPage,
  'reports-hub-sessions-returning': RelatorioReturningPage,
  'reports-hub-sessions-general': RelatorioGeneralPage,
  'reports-hub-sessions-evolutive': RelatorioEvolutivePage,
  'reports-hub-sessions-details': RelatorioDetailsPage,
  'reports-hub-sessions-bookings': RelatorioBookingsPage,
  'reports-hub-sessions-rankings': RelatorioRankingsPage,
  'reports-hub-sessions-heatmap': RelatorioHeatmapPage,
}
