import { PendingPage } from './PendingPage'

// Figma app (디자인)의 SC 화면을 기준으로 구성한 PWA 경로입니다.
// 필터, 삭제 확인, 서명 결과 등은 해당 화면의 상태로 처리합니다.
export const appLoginRoute = { path: '/app/login', element: <PendingPage /> }
export const appSignupRoute = { path: '/app/signup', element: <PendingPage /> }

export const appPageRoutes = [
  { path: '/app', name: '메인', figma: 'SC-22' },
  { path: '/app/scan/qr', name: 'QR 기기 확인', figma: 'SC-01' },
  { path: '/app/scan/nfc', name: 'NFC 기기 확인', figma: 'SC-01' },
  { path: '/app/scan/manual', name: '수동 일련번호 입력', figma: 'SC-02' },
  { path: '/app/inspections/target/:assetId', name: '점검 대상 상세', figma: 'SC-03' },
  { path: '/app/inspections/:id/form', name: '점검표 입력', figma: 'SC-04' },
  { path: '/app/inspections/:id/complete', name: '점검 완료 서명', figma: 'SC-05' },
  { path: '/app/inspections', name: '점검 이력 목록', figma: 'SC-06' },
  { path: '/app/inspections/:id', name: '점검 이력 상세', figma: 'SC-07' },
  { path: '/app/tags/nfc', name: 'NFC 태그 목록', figma: 'SC-08' },
  { path: '/app/tags/qr', name: 'QR 태그 목록', figma: 'SC-08' },
  { path: '/app/tags/nfc/new', name: 'NFC 태그 등록', figma: 'SC-09' },
  { path: '/app/tags/nfc/:id', name: 'NFC 태그 상세', figma: 'SC-09' },
  { path: '/app/tags/nfc/:id/edit', name: 'NFC 태그 수정', figma: 'SC-09' },
  { path: '/app/qr-codes', name: 'QR 코드 목록', figma: 'SC-10' },
  { path: '/app/qr-codes/new', name: 'QR 코드 등록', figma: 'SC-11' },
  { path: '/app/qr-codes/:id', name: 'QR 코드 상세', figma: 'SC-11' },
  { path: '/app/qr-codes/:id/edit', name: 'QR 코드 수정', figma: 'SC-11' },
  { path: '/app/notifications', name: '알림 목록', figma: 'SC-12' },
  { path: '/app/notifications/:id', name: '알림 상세', figma: 'SC-13' },
  { path: '/app/devices', name: '엣지 디바이스 목록', figma: 'SC-14' },
  { path: '/app/devices/:id', name: '엣지 디바이스 상세', figma: 'SC-15' },
  { path: '/app/devices/:id/sensors/new', name: '센서 등록', figma: 'SC-16' },
  { path: '/app/devices/new', name: '엣지 디바이스 등록', figma: 'SC-17' },
  { path: '/app/devices/:id/edit', name: '엣지 디바이스 수정', figma: 'SC-19' },
  { path: '/app/devices/:id/sensors', name: '등록된 센서 목록', figma: 'SC-20' },
  { path: '/app/profile', name: '마이페이지', figma: 'SC-23' },
  { path: '/app/assets', name: '자산 목록', figma: 'SC-26' },
  { path: '/app/assets/:id', name: '자산 상세', figma: 'SC-27' },
  { path: '/app/assets/new', name: '신규 자산 등록', figma: 'SC-28' },
  { path: '/app/assets/:id/edit', name: '자산 수정', figma: 'SC-29' },
  { path: '/app/equipment', name: '설비 목록', figma: 'SC-31' },
  { path: '/app/equipment/:id', name: '설비 상세', figma: 'SC-32' },
  { path: '/app/equipment/new', name: '신규 설비 등록', figma: 'SC-33' },
  { path: '/app/equipment/:id/edit', name: '설비 수정', figma: 'SC-34' },
  { path: '/app/equipment/:id/devices', name: '엣지 디바이스 연결 관리', figma: 'SC-36' },
  { path: '/app/equipment/:id/history', name: '설비 상태 이력', figma: 'SC-37' },
] as const

export const appRoutes = appPageRoutes.map(({ path }) => ({
  path,
  element: <PendingPage />,
}))

