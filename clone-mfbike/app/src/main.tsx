import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './index.css'
import { LayoutApp } from '@/components/compartilhados/shell/LayoutApp'
import Inicio from '@/pages/Inicio'
import Planos from '@/pages/Planos'
import Agenda from '@/pages/Agenda'
import TrabalheConosco from '@/pages/TrabalheConosco'
import TermosECondicoes from '@/pages/TermosECondicoes'

const router = createBrowserRouter([
  {
    element: <LayoutApp />,
    children: [
      { path: '/', element: <Inicio /> },
      { path: '/planos', element: <Planos /> },
      { path: '/agenda', element: <Agenda /> },
      { path: '/trabalhe-conosco', element: <TrabalheConosco /> },
      { path: '/docs/termos-e-condicoes', element: <TermosECondicoes /> },
    ],
  },
])

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
