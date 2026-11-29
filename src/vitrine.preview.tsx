// Vitrine 미리보기 공통 설정. 미리보기는 main.tsx를 거치지 않으므로 전역 CSS(Tailwind·토큰)를 여기서 불러온다.
import "./index.css"

import type { PreviewWrapperProps } from "vite-plugin-react-vitrine/preview"

export default function PreviewSetup({ children }: PreviewWrapperProps) {
  return <div className="p-6">{children}</div>
}
