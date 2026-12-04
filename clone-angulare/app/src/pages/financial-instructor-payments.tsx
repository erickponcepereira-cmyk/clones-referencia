import { HeroPlanos } from '@/components/financial-instructor-payments/hero-planos'
import { ListaPlanos } from '@/components/financial-instructor-payments/lista-planos'

export default function FinancialInstructorPaymentsPage() {
  return (
    <div className="flex flex-col gap-6">
      <HeroPlanos />
      <ListaPlanos />
    </div>
  )
}
