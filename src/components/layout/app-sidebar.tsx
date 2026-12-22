import { Fragment } from "react"
import { NavLink } from "react-router-dom"
import { cn } from "cn"

import { Separator } from "@/components/ui/separator"

/*
 * Figma "Component 최종 > WEB > Sidebar-Web". 너비 252.
 * 텍스트 메뉴만 · 구분선으로 그룹 · 메뉴 높이 40 · 선택 시 Primary/50 배경 + Bold · Radius 8.
 * WEB 전용이라 접기 기능은 없다. 현재 경로와 같은 메뉴가 자동으로 선택된다.
 */
type SidebarItem = {
  label: string
  to: string
}

type AppSidebarProps = React.ComponentProps<"aside"> & {
  /** 그룹 단위 메뉴. 그룹 사이에 구분선이 들어간다 */
  groups: SidebarItem[][]
}

function AppSidebar({ className, groups, ...props }: AppSidebarProps) {
  return (
    <aside
      data-slot="app-sidebar"
      className={cn(
        "flex w-63 shrink-0 flex-col overflow-y-auto border-r border-muted bg-background px-3 py-5",
        className
      )}
      {...props}
    >
      <nav aria-label="주 메뉴" className="flex flex-col">
        {groups.map((group, index) => (
          <Fragment key={group.map((item) => item.to).join("|")}>
            {index > 0 && <Separator className="my-3 bg-muted" />}
            <ul className="flex flex-col gap-0.5">
              {group.map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    end
                    className={({ isActive }) =>
                      cn(
                        "flex h-10 items-center rounded-lg px-3 text-sm text-neutral-700 outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
                        isActive && "bg-accent font-bold text-accent-foreground"
                      )
                    }
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </Fragment>
        ))}
      </nav>
    </aside>
  )
}

export { AppSidebar }
export type { AppSidebarProps, SidebarItem }
