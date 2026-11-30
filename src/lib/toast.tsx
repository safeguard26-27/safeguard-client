import type * as React from "react"
import { toast, type ExternalToast } from "sonner"
import { InfoIcon } from "@phosphor-icons/react"

/*
 * Figma "Toast_web" 강조 토스트 (파란 배경, hover 시 진한 파랑).
 * Toaster(ui/sonner.tsx)의 기본 스타일을 덮어써야 해서 important(!)를 쓴다.
 */
const emphasisClassNames: ExternalToast["classNames"] = {
  toast:
    "min-h-12! border-primary! bg-primary! px-4! py-3! text-primary-foreground! shadow-toast-emphasis! hover:bg-primary-600! hover:shadow-toast-emphasis-hover!",
  icon: "text-primary-foreground!",
  description: "text-primary-50!",
  actionButton: "text-primary-foreground! underline hover:bg-transparent!",
  closeButton: "text-primary-foreground!",
}

function toastEmphasis(message: React.ReactNode, data?: ExternalToast) {
  return toast(message, {
    icon: <InfoIcon />,
    ...data,
    classNames: { ...emphasisClassNames, ...data?.classNames },
  })
}

export { toast, toastEmphasis }
