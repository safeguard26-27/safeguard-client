import { BellIcon } from "@phosphor-icons/react"
import { Link } from "react-router-dom"
import { cn } from "cn"

import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"

/*
 * Figma "Component 최종 > WEB > Header-Web".
 * 로고 + 알림(안 읽은 알림이 있으면 빨간 점) + 프로필(→ 마이페이지). 설정 아이콘 없음.
 * 이름·역할·링크는 props로 받는다. 사용자 정보 연동은 쓰는 쪽에서 한다.
 */
type AppHeaderProps = React.ComponentProps<"header"> & {
  /** 표시 이름. "님"은 컴포넌트가 붙인다 */
  userName: string
  /** 역할 (예: 시설 관리자) */
  userRole?: string
  /** 안 읽은 알림 여부 */
  hasUnreadNotifications?: boolean
  notificationsTo: string
  profileTo: string
}

function AppHeader({
  className,
  userName,
  userRole,
  hasUnreadNotifications = false,
  notificationsTo,
  profileTo,
  ...props
}: AppHeaderProps) {
  return (
    <header
      data-slot="app-header"
      className={cn(
        "flex h-10 shrink-0 items-center justify-between border-b border-muted bg-background pr-6 pl-8 box-content",
        className
      )}
      {...props}
    >
      <span className="text-xl font-bold tracking-tight text-foreground">Safeguard</span>

      <div className="flex items-center gap-3">
        <Button variant="ghost" size="icon" asChild className="relative text-neutral-700">
          <Link to={notificationsTo} aria-label="알림">
            <BellIcon className="size-5" />
            {hasUnreadNotifications && (
              <>
                <span className="absolute top-1.25 right-1.5 size-2 rounded-sm border-2 border-background bg-destructive" />
                <span className="sr-only">새 알림 있음</span>
              </>
            )}
          </Link>
        </Button>

        <Separator orientation="vertical" className="mx-1 h-7 self-center bg-muted" />

        <Link
          to={profileTo}
          className="flex items-center gap-2 rounded-lg pl-1 outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
        >
          <span className="flex flex-col text-left">
            <span className="text-sm leading-normal text-foreground">{userName} 님</span>
            {userRole && (
              <span className="text-xs leading-normal text-muted-foreground">{userRole}</span>
            )}
          </span>
          <Avatar className="size-9.5">
            <AvatarFallback className="bg-accent text-xs font-bold text-accent-foreground">
              {userName.slice(0, 2)}
            </AvatarFallback>
          </Avatar>
        </Link>
      </div>
    </header>
  )
}

export { AppHeader }
export type { AppHeaderProps }
