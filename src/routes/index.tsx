import { createBrowserRouter, Navigate } from 'react-router-dom'
import { RequireAuth } from './RequireAuth'
import { webLoginRoute, webSignupRoute, webPageRoutes } from './webRoutes'
import { appLoginRoute, appSignupRoute, appRoutes } from './appRoutes'

export const router = createBrowserRouter([
  webLoginRoute,
  webSignupRoute,
  appLoginRoute,
  appSignupRoute,
  {
    element: <RequireAuth />,
    children: [
      ...webPageRoutes,

      ...appRoutes,
    ],
  },
  { path: '*', element: <Navigate to="/" replace /> },
])
