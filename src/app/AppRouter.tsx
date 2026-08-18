import {
  RouterProvider,
  createBrowserRouter,
} from 'react-router-dom'

import { StoreLayout } from '@/layouts/StoreLayout'
import { Home } from '@/pages/Home/Home'
import { NotFound } from '@/pages/NotFound/NotFound'
import { Shop } from '@/pages/Shop/Shop'

import { ROUTES } from './routes/routePaths'

const router = createBrowserRouter([
  {
    element: <StoreLayout />,
    children: [
      {
        path: ROUTES.HOME,
        element: <Home />,
      },
      {
        path: ROUTES.SHOP,
        element: <Shop />,
      },
      {
        path: '*',
        element: <NotFound />,
      },
    ],
  },
])

export function AppRouter() {
  return (
    <RouterProvider router={router} />
  )
}