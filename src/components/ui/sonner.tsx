"use client"

import { Toaster as Sonner, type ToasterProps } from "sonner"
import {
  CheckCircleIcon,
  CircleNotchIcon,
  InfoIcon,
  WarningIcon,
  XCircleIcon,
  XIcon,
} from "@phosphor-icons/react"

/*
 * shadcn Sonner를 Figma "Toast_web" 시안에 맞춘 것. 너비 420 · radius 8 · icon 18.
 * - toast.info: 기본 (흰 배경, 왼쪽 굵은 파란 테두리). hover 시 연회색 배경
 * - toast.success / toast.warning / toast.error: 상태 (왼쪽 테두리 색이 다름)
 * - toast("메시지", { icon }): 한 줄 짧은 알림 (테두리 강조 없음)
 * - toastEmphasis(): 강조 (파란 배경) → src/lib/toast.tsx
 * 액션 버튼은 action: { label: "확인", onClick }, 닫기는 Toaster의 closeButton으로 붙는다.
 * 다크 모드를 쓰지 않으므로 next-themes 없이 light로 고정한다.
 */
const Toaster = ({ ...props }: ToasterProps) => {
  return (
    <Sonner
      theme="light"
      closeButton
      className="toaster group"
      icons={{
        success: <CheckCircleIcon />,
        info: <InfoIcon />,
        warning: <WarningIcon />,
        error: <XCircleIcon />,
        loading: <CircleNotchIcon className="animate-spin" />,
        close: <XIcon />,
      }}
      style={
        {
          "--width": "calc(var(--spacing) * 105)",
        } as React.CSSProperties
      }
      toastOptions={{
        unstyled: true,
        classNames: {
          toast:
            "group/toast flex min-h-12 w-full items-center gap-3 rounded-lg border bg-background px-4 py-3 text-foreground transition-[background-color,box-shadow]",
          default: "min-h-11 border-muted px-3.5 py-2.5",
          info: "border-l-4 border-primary shadow-toast hover:bg-neutral-50 hover:shadow-toast-hover",
          success: "border-l-4 border-secondary-600",
          warning: "border-l-4 border-warning-500",
          error: "border-l-4 border-destructive",
          icon: "flex shrink-0 items-center justify-center [&>svg]:size-4.5 group-data-[type=error]/toast:text-destructive group-data-[type=info]/toast:text-primary group-data-[type=success]/toast:text-secondary-600 group-data-[type=warning]/toast:text-warning-500",
          content: "flex min-w-0 flex-1 flex-col gap-0.5",
          title: "text-sm font-medium",
          description:
            "text-sm text-neutral-700 group-data-[type=error]/toast:text-foreground group-data-[type=success]/toast:text-foreground group-data-[type=warning]/toast:text-foreground",
          actionButton:
            "shrink-0 cursor-pointer rounded-sm px-1.5 py-1 text-sm font-bold text-primary outline-none hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50 group-data-[type=error]/toast:text-destructive group-data-[type=info]/toast:group-hover/toast:bg-accent group-data-[type=warning]/toast:text-warning-700",
          closeButton:
            "order-last flex size-5 shrink-0 cursor-pointer items-center justify-center rounded-sm text-muted-foreground outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 group-hover/toast:text-foreground [&>svg]:size-4",
        },
      }}
      {...props}
    />
  )
}

export { Toaster }
