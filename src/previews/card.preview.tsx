import * as React from "react"
import { Button } from "@/components/ui/button"
import { Card, CardHeader, CardTitle, CardContent, CardAction, CardFooter } from "@/components/ui/card"

const states = ["default", "elevated", "hover", "selected", "action"] as const

/** @preview name="Card/전체 상태" */
export function CardStates() {
  const [message, setMessage] = React.useState("버튼을 눌러 동작을 확인하세요.")
  return <div className="grid w-[1070px] grid-cols-3 gap-10">
    <p className="col-span-3 text-sm text-muted-foreground" role="status">{message}</p>
    {states.map((variant) => <div key={variant} className="grid gap-2">
      <p className="text-xs text-muted-foreground">{variant}</p>
      <Card variant={variant} className="w-[330px]">
        <CardHeader><CardTitle>3층 복도 소화기</CardTitle></CardHeader>
        <CardContent>관리번호 FE-0012<br />마지막 점검일 2026 09-01</CardContent>
        {variant === "action" ? <CardFooter><Button type="button" variant="outline" size="sm" onClick={() => setMessage(`${variant} 취소`)}>취소</Button><Button type="button" size="sm" onClick={() => setMessage(`${variant} 확인`)}>확인</Button></CardFooter>
          : <CardAction><Button type="button" variant="outline" size="sm" onClick={() => setMessage(`${variant} 취소`)}>취소</Button><Button type="button" size="sm" onClick={() => setMessage(`${variant} 확인`)}>확인</Button></CardAction>}
      </Card>
    </div>)}
  </div>
}
