// Figma "Toast_web", "Modal_web", "ConfirmModal" 시안. (Vitrine 미리보기 전용)
// 모달·토스트는 버튼을 눌러 띄운다. 미리보기 창은 내용 높이에 맞춰 줄어들므로 최소 높이를 준다.
import { CopyIcon, ExclamationMarkIcon } from "@phosphor-icons/react"

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogDetail,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogMedia,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogBody,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Toaster } from "@/components/ui/sonner"
import { toast, toastEmphasis } from "@/lib/toast"

const saved = {
  description: "클라우드 서버에 안전하게 동기화되었습니다.",
  action: { label: "확인", onClick: () => {} },
}

/** @preview name="Feedback/Toast" */
export function ToastStates() {
  return (
    <div className="flex min-h-120 flex-col gap-4">
      <div className="flex flex-wrap gap-2">
        <Button variant="outline" onClick={() => toast.info("데이터 저장이 완료되었습니다.", saved)}>
          기본
        </Button>
        <Button
          variant="outline"
          onClick={() =>
            toast.success("데이터 저장이 완료되었습니다.", {
              description: "클라우드 서버에 안전하게 동기화되었습니다.",
            })
          }
        >
          성공
        </Button>
        <Button
          variant="outline"
          onClick={() =>
            toast.warning("소방 설비 경고 감지", {
              description: "소방 설비의 경고가 3회 감지되었습니다.",
              action: { label: "확인", onClick: () => {} },
            })
          }
        >
          경고
        </Button>
        <Button
          variant="outline"
          onClick={() =>
            toast.error("파일 업로드 실패", {
              description: "네트워크 연결이 끊겼습니다.",
              action: { label: "재시도", onClick: () => {} },
            })
          }
        >
          실패
        </Button>
        <Button
          variant="outline"
          onClick={() => toast("링크가 클립보드에 복사되었습니다.", { icon: <CopyIcon /> })}
        >
          한 줄 알림
        </Button>
        <Button variant="outline" onClick={() => toastEmphasis("데이터 저장이 완료되었습니다.", saved)}>
          강조
        </Button>
      </div>
      <Toaster />
    </div>
  )
}

/** @preview name="Feedback/Modal" */
export function ModalSizes() {
  return (
    <div className="flex min-h-200 items-start gap-2">
      <Dialog>
        <DialogTrigger asChild>
          <Button variant="outline">기본 (580)</Button>
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>신규 자산 등록</DialogTitle>
          </DialogHeader>
          <DialogBody>
            <p className="text-muted-foreground">입력 폼 자리 (Input은 다른 이슈에서 구현)</p>
          </DialogBody>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">취소</Button>
            </DialogClose>
            <Button>자산 등록</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog>
        <DialogTrigger asChild>
          <Button variant="outline">큰 크기 (760)</Button>
        </DialogTrigger>
        <DialogContent size="lg">
          <DialogHeader>
            <DialogTitle>1층 로비 소화기</DialogTitle>
            <DialogDescription>AST-본관-1-001 | 상태 판정 시각: 2026-08-13 10:14:02</DialogDescription>
          </DialogHeader>
          <DialogBody>
            <p className="rounded-xl border border-muted bg-neutral-50 p-4 text-neutral-700">
              최근 24시간 동안 발생한 치명적인 장애 내역이 없습니다.
            </p>
          </DialogBody>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">취소</Button>
            </DialogClose>
            <Button>확인</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}

/** @preview name="Feedback/Confirm Modal" */
export function ConfirmModal() {
  return (
    <div className="flex min-h-200 items-start gap-2">
      <AlertDialog>
        <AlertDialogTrigger asChild>
          <Button variant="destructive">삭제 확인</Button>
        </AlertDialogTrigger>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogMedia>
              <ExclamationMarkIcon weight="bold" />
            </AlertDialogMedia>
            <AlertDialogTitle>자산을 삭제하시겠습니까?</AlertDialogTitle>
            <AlertDialogDescription>
              삭제 후에는 관련 연결이 해제되며 화면에서 복구할 수 없습니다.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogDetail label="대상">AST-본관-1-001 · 1층 로비 소화기</AlertDialogDetail>
          <AlertDialogFooter>
            <AlertDialogCancel>취소</AlertDialogCancel>
            <AlertDialogAction variant="destructive">삭제</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}
