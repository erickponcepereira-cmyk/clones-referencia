import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { ThemeProvider } from 'next-themes'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './index.css'
import { AppShell } from '@/components/compartilhados/app-shell'
import { TooltipProvider } from '@/components/ui/tooltip'
import AbaAtivaPage from '@/pages/aba-ativa'
import RegistersBenefitsPage from '@/pages/registers__benefits'

const router = createBrowserRouter([
  {
    element: <AppShell />,
    children: [
      { path: '/', element: <AbaAtivaPage /> },
      { path: '/registers/benefits', element: <RegistersBenefitsPage /> },
    ],
  },
])

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>
      <TooltipProvider>
        <RouterProvider router={router} />
      </TooltipProvider>
    </ThemeProvider>
  </StrictMode>,
)
