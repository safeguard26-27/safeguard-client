import { PendingPage } from './PendingPage'
import DashboardPage from '@/pages/DashboardPage'
import { pageRoutes } from './pageRoutes'



// 로그인은 공개 경로로 별도 등록합니다.
export const webLoginRoute = { path: '/login', element: <PendingPage /> }
export const webSignupRoute = { path: '/signup', element: <PendingPage /> }

export const webPageRoutes = pageRoutes.map(({ path }) => ({
  path,
  element: path === '/' ? <DashboardPage /> : <PendingPage />,
}))


