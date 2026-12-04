import { useSearchParams } from 'react-router-dom'
import DashboardPage from '@/pages/dashboard'
import { registroAbas } from '@/pages/registro-abas'

/** Raiz "/": escolhe a tela pelo parâmetro tab-active; sem parâmetro (ou nome desconhecido), o painel. */
export default function AbaAtivaPage() {
  const [params] = useSearchParams()
  const nome = params.get('tab-active')
  const Pagina = nome ? registroAbas[nome] : undefined
  return Pagina ? <Pagina key={nome} /> : <DashboardPage />
}
