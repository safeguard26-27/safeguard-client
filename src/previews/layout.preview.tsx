// Figma "Component 최종 > WEB" Header · Sidebar · Summary. (Vitrine 미리보기 전용, 예시 문구만 사용)
import { MemoryRouter } from "react-router-dom"

import { AppHeader } from "@/components/layout/app-header"
import { AppSidebar } from "@/components/layout/app-sidebar"
import { SummaryStrip } from "@/components/summary-strip"

const sidebarGroups = [
  [{ label: "대시보드", to: "/" }],
  [
    { label: "점검 관리", to: "/inspections" },
    { label: "QR 관리", to: "/qr" },
  ],
  [
    { label: "자산 관리", to: "/assets" },
    { label: "설비 관리", to: "/equipment" },
    { label: "엣지 디바이스 관리", to: "/devices" },
  ],
]

/** @preview name="Layout/Header" */
export function HeaderPreview() {
  return (
    <MemoryRouter>
      <AppHeader
        userName="홍길동"
        userRole="시설 관리자"
        hasUnreadNotifications
        notificationsTo="/notifications"
        profileTo="/mypage"
      />
    </MemoryRouter>
  )
}

/** @preview name="Layout/Sidebar" */
export function SidebarPreview() {
  return (
    <MemoryRouter initialEntries={["/equipment"]}>
      <AppSidebar groups={sidebarGroups} className="h-140" />
    </MemoryRouter>
  )
}

/** @preview name="Layout/Summary" */
export function SummaryPreview() {
  return (
    <SummaryStrip
      items={[
        { label: "전체 설비", value: 248 },
        { label: "정상", value: 221, tone: "normal" },
        { label: "주의", value: 18, tone: "warning" },
        { label: "위험", value: 6, tone: "danger" },
      ]}
    />
  )
}
