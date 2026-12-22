import * as React from "react"
import { Input } from "@/components/ui/input"
import { Select } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"

/** @preview name="Input/텍스트와 비밀번호" */
export function InputStates() {
  return <div className="grid min-w-[960px] grid-cols-4 gap-5">
    <Input label="텍스트 · 기본" placeholder="예) 3층 복도 A-01" helperText="관리 위치를 입력하세요" />
    <Input label="텍스트 · 포커스 확인" defaultValue="3층 복도" helperText="클릭하거나 Tab 키를 누르세요" />
    <Input label="텍스트 · 오류" error="필수 입력 항목입니다" placeholder="예) 3층 복도 A-01" />
    <Input label="텍스트 · 비활성" disabled placeholder="예) 3층 복도 A-01" helperText="수정할 수 없습니다" />
    <Input label="비밀번호 · 기본" type="password" placeholder="8자 이상 입력" helperText="영문·숫자 조합" />
    <Input label="비밀번호 · 표시 전환" type="password" defaultValue="safe1234" helperText="표시 버튼을 누르세요" />
    <Input label="비밀번호 · 오류" type="password" error="필수 입력 항목입니다" />
    <Input label="비밀번호 · 비활성" type="password" defaultValue="safe1234" disabled helperText="수정할 수 없습니다" />
    <Input label="검색 · 기본" type="search" placeholder="소화기·위치 검색" />
    <Input label="검색 · 입력" type="search" defaultValue="A동" />
  </div>
}

/** @preview name="Input/실시간 검증" */
export function InputValidation() {
  const [error, setError] = React.useState(true)
  const [value, setValue] = React.useState("")
  return <div className="grid w-80 gap-4">
    <Input label="4~12자 입력" value={value} onChange={(e) => setValue(e.currentTarget.value)}
      helperText="4~12자 범위입니다" validate={(v) => v.length < 4 ? "최소 4자 이상 입력해 주세요." : v.length > 12 ? "최대 12자까지 입력할 수 있습니다." : undefined} />
    <Input label="외부 오류 전환" error={error ? "필수 입력 항목입니다" : undefined} helperText="정상 상태입니다" />
    <Button type="button" variant="outline" onClick={() => setError(!error)}>오류 전환</Button>
  </div>
}

/** @preview name="Select/상태" */
export function SelectStates() {
  const options = [{ value: "1", label: "1층 로비" }, { value: "3", label: "3층 복도" }, { value: "x", label: "선택 불가", disabled: true }]
  return <div className="grid w-[720px] grid-cols-3 gap-4">
    <Select label="기본" options={options} defaultValue="3" helperText="목록에서 선택" />
    <Select label="오류" options={options} defaultValue="3" error="위치를 선택해 주세요" />
    <Select label="비활성" options={options} defaultValue="3" disabled helperText="수정할 수 없습니다" />
  </div>
}

/** @preview name="Textarea/상태" */
export function TextareaStates() {
  const [memo, setMemo] = React.useState("")
  return <div className="grid w-[880px] grid-cols-3 gap-4">
    <Textarea label="기본" maxLength={200} value={memo} onChange={(e) => setMemo(e.currentTarget.value)} helperText={`${memo.length}/200자`} error={memo.length > 0 && memo.trim().length < 4 ? "최소 4자 이상 입력해 주세요." : undefined} />
    <Textarea label="오류" error="필수 입력 항목입니다" />
    <Textarea label="비활성" disabled helperText="수정할 수 없습니다" />
  </div>
}
