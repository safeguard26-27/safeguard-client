import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"

/** @preview name="Tab/크기와 선택" */
export function TabStates() {
  return <div className="grid gap-6">
    <Tabs defaultValue="info"><TabsList variant="line" size="md" aria-label="상세 탭">
      <TabsTrigger value="info">기본 정보</TabsTrigger><TabsTrigger value="history">점검 이력</TabsTrigger>
    </TabsList><TabsContent value="info">기본 정보 내용</TabsContent><TabsContent value="history">점검 이력 내용</TabsContent></Tabs>
    <Tabs defaultValue="all"><TabsList variant="line" size="sm" aria-label="층별 탭">
      {[["all", "전체"], ["1", "1층"], ["2", "2층"], ["3", "3층"]].map(([value, label]) => <TabsTrigger key={value} value={value}>{label}</TabsTrigger>)}
    </TabsList><TabsContent value="all">전체</TabsContent><TabsContent value="1">1층</TabsContent><TabsContent value="2">2층</TabsContent><TabsContent value="3">3층</TabsContent></Tabs>
  </div>
}
