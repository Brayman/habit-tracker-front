import { useState } from "react"
import { Link } from "react-router-dom"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { toast } from "sonner"
import { Card, CardContent } from "../components/ui/card"
import { Badge } from "../components/ui/badge"
import { Button } from "../components/ui/button"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "../components/ui/alert-dialog"
import { Check } from "@phosphor-icons/react"
import { HabitHeatmap } from "./Heatmap/HabitHeatmap"
import { markToday, unmarkToday } from "../lib/api"

export type Habit = {
  id: number
  name: string
  description?: string | null
  current_streak: number
  longest_streak: number
  completed_dates: string[]
}

export function HabitCard({ habit }: { habit: Habit }) {
  const queryClient = useQueryClient()
  const [confirmOpen, setConfirmOpen] = useState(false)

  const today = new Date().toISOString().split("T")[0]
  const isTodayMarked = habit.completed_dates?.includes(today) ?? false

  const markMutation = useMutation({
    mutationFn: () => markToday(habit.id),
    onSuccess: () => {
      toast.success("День отмечен")
      queryClient.invalidateQueries({ queryKey: ["habits"] })
    },
    onError: (error: Error) => toast.error(error.message),
  })

  const unmarkMutation = useMutation({
    mutationFn: () => unmarkToday(habit.id),
    onSuccess: () => {
      toast.success("Отметка снята")
      queryClient.invalidateQueries({ queryKey: ["habits"] })
      setConfirmOpen(false)
    },
    onError: (error: Error) => toast.error(error.message),
  })

  const handleCheckClick = () => {
    if (isTodayMarked) {
      setConfirmOpen(true)
    } else {
      markMutation.mutate()
    }
  }

  const isPending = markMutation.isPending || unmarkMutation.isPending

  return (
    <>
      <Link to={`/habits/${habit.id}`} className="block">
        <Card className="overflow-hidden hover:bg-accent/40 transition-colors">
          <CardContent className="p-4">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <div className="size-10 rounded-xl bg-emerald-500/15 flex items-center justify-center shrink-0 text-lg">
                  📖
                </div>
                <div className="min-w-0">
                  <p className="font-medium truncate">{habit.name}</p>
                  <p className="text-sm text-muted-foreground truncate">
                    {habit.description || "Без описания"}
                  </p>
                </div>
              </div>

              <Button
                size="icon"
                variant={isTodayMarked ? "default" : "secondary"}
                className="rounded-full shrink-0"
                disabled={isPending}
                onClick={(e) => {
                  e.preventDefault()
                  e.stopPropagation()
                  handleCheckClick()
                }}
              >
                <Check weight="bold" />
              </Button>
            </div>

            <div className="mt-4">
              <HabitHeatmap completedDates={habit.completed_dates ?? []} />
            </div>

            <div className="flex items-center gap-2 mt-3">
              <Badge variant="secondary" className="rounded-full">
                🔥 {habit.current_streak}
              </Badge>
              <Badge variant="outline" className="rounded-full">
                Макс. {habit.longest_streak}
              </Badge>
            </div>
          </CardContent>
        </Card>
      </Link>

      <AlertDialog open={confirmOpen} onOpenChange={setConfirmOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Снять отметку?</AlertDialogTitle>
            <AlertDialogDescription>
              Сегодняшний день будет отмечен как невыполненный.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Отмена</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => unmarkMutation.mutate()}
              disabled={unmarkMutation.isPending}
            >
              {unmarkMutation.isPending ? "Снятие..." : "Снять"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  )
}