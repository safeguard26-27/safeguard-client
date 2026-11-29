// Figma "Checkbox-Web", "Radio-Web", "Switch-Web" 시안과 같은 배치. (Vitrine 미리보기 전용)
import { Checkbox } from "@/components/ui/checkbox"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Switch } from "@/components/ui/switch"

const labelText = { default: "text-xs", lg: "text-base" } as const
const sizes = ["default", "lg"] as const

/** @preview name="Form/Checkbox" */
export function CheckboxStates() {
  return (
    <div className="flex gap-16">
      {sizes.map((size) => (
        <div key={size} className={`flex flex-col gap-3 ${labelText[size]}`}>
          <label className="flex items-center gap-2">
            <Checkbox size={size} /> 선택되지 않음
          </label>
          <label className="flex items-center gap-2">
            <Checkbox size={size} defaultChecked /> 선택됨
          </label>
          <label className="flex items-center gap-2">
            <Checkbox size={size} checked="indeterminate" /> 마이너스 바
          </label>
          <label className="flex items-center gap-2 text-muted-foreground">
            <Checkbox size={size} defaultChecked disabled /> 수정할 수 없음
          </label>
        </div>
      ))}
    </div>
  )
}

/** @preview name="Form/Radio" */
export function RadioStates() {
  return (
    <div className="flex gap-16">
      {sizes.map((size) => (
        <RadioGroup key={size} defaultValue="b" className={`w-auto gap-3 ${labelText[size]}`}>
          <label className="flex items-center gap-2">
            <RadioGroupItem size={size} value="a" /> 선택되지 않음
          </label>
          <label className="flex items-center gap-2">
            <RadioGroupItem size={size} value="b" /> 선택됨
          </label>
          <label className="flex items-center gap-2 text-muted-foreground">
            <RadioGroupItem size={size} value="c" disabled /> 수정할 수 없음
          </label>
        </RadioGroup>
      ))}
    </div>
  )
}

/** @preview name="Form/Switch" */
export function SwitchStates() {
  return (
    <div className="flex gap-16">
      {sizes.map((size) => (
        <div key={size} className={`flex w-48 flex-col gap-3 ${labelText[size]}`}>
          <label className="flex items-center justify-between">
            선택되지 않음 <Switch size={size} />
          </label>
          <label className="flex items-center justify-between">
            선택됨 <Switch size={size} defaultChecked />
          </label>
          <label className="flex items-center justify-between text-muted-foreground">
            수정할 수 없음 <Switch size={size} disabled />
          </label>
        </div>
      ))}
    </div>
  )
}
