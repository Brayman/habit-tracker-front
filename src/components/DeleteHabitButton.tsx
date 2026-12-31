import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { TrashIcon } from "@phosphor-icons/react"
import { toast } from "sonner"
import { Button } from "#components/ui/button"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "#components/ui/alert-dialog"
import { deleteHabit } from "#lib/api"

export function DeleteHabitButton({ habitId, habitName }: { habitId: number; habitName: string }) {
    const [open, setOpen] = useState(false)
    const nav = useNavigate()
    const queryClient = useQueryClient()

    const deleteMutation = useMutation({
        mutationFn: () => deleteHabit(habitId),
        onSuccess: () => {
            toast.success("Привычка удалена")
            nav("/", { replace: true })
            queryClient.removeQueries({ queryKey: ["habit", String(habitId)] })
            queryClient.invalidateQueries({ queryKey: ["habits"] })
            queryClient.invalidateQueries({ queryKey: ["logs"] })
        },
        onError: (error: Error) => toast.error(error.message),
    })

    return (
    <>
      <Button variant="ghost" size="icon" aria-label="Удалить привычку" onClick={() => setOpen(true)}>
        <TrashIcon />
      </Button>

      <AlertDialog open={open} onOpenChange={setOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Удалить «{habitName}»?</AlertDialogTitle>
            <AlertDialogDescription>
              Привычка, все отметки и история будут удалены навсегда. В журнале останется только запись об удалении.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={deleteMutation.isPending}>Отмена</AlertDialogCancel>
            <AlertDialogAction
              variant="destructive"
              onClick={() => deleteMutation.mutate()}
              disabled={deleteMutation.isPending}
            >
              {deleteMutation.isPending ? "Удаление..." : "Удалить"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  )
}