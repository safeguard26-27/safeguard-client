import * as React from "react"
import { DataTable, type Column } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

type Asset = { code: string; type: string; name: string; maker: string; installed: string; lifetime: string; status: "정상" | "주의" | "위험" }
const data: Asset[] = Array.from({ length: 13 }, (_, i) => ({ code: `AST-본관-${i + 1}-001`, type: "소화기", name: i === 5 ? "본관 지하 연결 통로 소화기 긴 이름 예시" : `${i + 1}층 복도 소화기`, maker: i % 2 ? "FX-2000 · 세이프텍" : "FX-1000 · 한국소방", installed: "2026-01-10", lifetime: "10년", status: i % 3 === 0 ? "주의" : i % 7 === 0 ? "위험" : "정상" }))
const columns: Column<Asset>[] = [
  { key: "code", header: "자산 코드", text: (r) => r.code, cell: (r) => r.code },
  { key: "type", header: "유형", width: 9, cell: (r) => r.type },
  { key: "name", header: "식별 이름", text: (r) => r.name, maxChars: 18, cell: (r) => <strong>{r.name}</strong> },
  { key: "maker", header: "제품명 / 제조사", text: (r) => r.maker, cell: (r) => r.maker },
  { key: "installed", header: "도입일", width: 14, cell: (r) => r.installed },
  { key: "lifetime", header: "유효 기간", width: 10, cell: (r) => r.lifetime },
  { key: "status", header: "상태", width: 10, cell: (r) => <Badge variant={r.status === "주의" ? "warning" : r.status === "위험" ? "destructive" : "default"}>{r.status}</Badge> },
  { key: "action", header: "관리", width: 10, cell: () => <Button size="sm" variant="outline">상세</Button> },
]

/** @preview name="Table/목록과 페이지" */
export function TableStates() {
  const [selected, setSelected] = React.useState<string>()
  return <div className="grid w-[1148px] gap-6">
    <p className="text-sm text-muted-foreground">행을 누르면 선택 상태를 확인할 수 있습니다. 선택된 행 · {selected ?? "없음"}</p>
    <DataTable title="목록" columns={columns} data={data} getRowKey={(r) => r.code} pageSize={4} selectedRowKey={selected} onRowSelect={(r) => setSelected(r.code)} />
    <DataTable title="빈 데이터" columns={columns} data={[]} getRowKey={(r) => r.code} />
  </div>
}
