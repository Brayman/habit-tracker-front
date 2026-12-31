import { useParams, Link } from "react-router-dom"
import { useQuery } from "@tanstack/react-query"
import { buttonVariants } from "../components/ui/button"
import { Card, CardContent } from "../components/ui/card"
import { Badge } from "../components/ui/badge"
import { HabitHeatmap } from "../components/Heatmap/HabitHeatmap"
import { ArrowLeft, PencilSimple } from "@phosphor-icons/react"
import { getHabit } from "#lib/api"
import { HabitCalendar } from "#components/HabitCalendar"
import { DeleteHabitButton } from "#components/DeleteHabitButton"


export function HabitPage() {
  const { id } = useParams()

  const { data: habit, isLoading, error } = useQuery({
    queryKey: ["habit", id],
    queryFn: () => {
      const habitId = Number(id)
      if (!Number.isInteger(habitId) || habitId <= 0) {
        throw new Error("Некорректный идентификатор привычки")
      }
      return getHabit(habitId)
    },
    enabled: Boolean(id)
  })

  if (!id) {
    return <div className="min-h-screen bg-background p-6">Привычка не найдена</div>
  }

  if (isLoading) {
    return <div className="min-h-screen bg-background flex items-center justify-center">Загрузка...</div>
  }

  if (error) {
    return <div className="min-h-screen bg-background p-6">{error.message}</div>
  }

  if (!habit) {
    return <div className="min-h-screen bg-background p-6">Привычка не найдена</div>
  }


  return (
    <div className="min-h-screen bg-background p-4 md:p-6">
      <div className="max-w-md mx-auto space-y-4">
        <div className="flex items-center justify-between">
          <Link to="/" className={buttonVariants({ variant: "ghost", size: "icon" })}>
            <ArrowLeft />
          </Link>
          <div className="flex items-center justify-between">
          <Link
            to={`/habits/${id}/edit`}
            className={buttonVariants({ variant: "ghost", size: "icon" })}
          >
            <PencilSimple />
          </Link>
          <DeleteHabitButton habitId={habit.id} habitName={habit.name} />
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="size-12 rounded-2xl bg-emerald-500/15 flex items-center justify-center text-2xl">
            🏋️
          </div>
          <div>
            <h1 className="text-xl font-semibold">{habit.name}</h1>
            <p className="text-sm text-muted-foreground">
              {habit.description || "Без описания"}
            </p>
          </div>
        </div>

        <Card>
          <CardContent className="p-4">
            <HabitHeatmap
              completedDates={habit.completed_dates ?? []}
              weeks={20}
              color="bg-emerald-400"
            />
            <div className="flex gap-2 mt-3">
              <Badge variant="secondary" className="rounded-full">🔥 {habit.current_streak}</Badge>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4 center">
            <HabitCalendar
              completedDates={habit.completed_dates ?? []}
              habitId={habit.id}
            />
          </CardContent>
        </Card>
      </div>
    </div>
  )
}