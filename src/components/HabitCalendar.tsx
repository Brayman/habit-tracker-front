import { useState } from "react"
import { Calendar } from "../components/ui/calendar"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { toast } from "sonner"
import { markDay, unmarkDay } from "../lib/api"
import { cn } from "cn"
import { useParams } from "react-router-dom"

interface HabitCalendarProps {
  habitId: number
  completedDates: string[] // "YYYY-MM-DD"
}
function toLocalDateString(date: Date): string {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, "0")
  const day = String(date.getDate()).padStart(2, "0")
  return `${year}-${month}-${day}`
}

function CustomDayButton({ day, modifiers, ...props }: any) {
  const isCompleted = modifiers.completed
  const isToday = modifiers.today

  return (
    <button
      {...props}
      className={cn(
        "h-12 w-full flex items-center justify-center text-sm font-normal transition-colors",
        "hover:bg-accent",
        isCompleted && "bg-emerald-500/30 text-white hover:bg-emerald-600",
        isToday && !isCompleted && "ring-2 ring-emerald-400 ring-inset",
        modifiers.outside && "text-muted-foreground/40",
        modifiers.disabled && "opacity-30 pointer-events-none"
      )}
    >
      {day.date.getDate()}
    </button>
  )
}

export function HabitCalendar({ habitId, completedDates }: HabitCalendarProps) {
  const queryClient = useQueryClient()
  const [month, setMonth] = useState(new Date())

  const completedSet = new Set(completedDates)

  const { id } = useParams()

  const toggleMutation = useMutation({
    mutationFn: async (date: Date) => {
      const dateStr = toLocalDateString(date)
      if (completedSet.has(dateStr)) {
        await unmarkDay(Number(id), dateStr)
      } else {
        await markDay(Number(id), dateStr)
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["habits"] })
      queryClient.invalidateQueries({ queryKey: ["logs"] })
      return queryClient.invalidateQueries({ queryKey: ["habit"] })
    },
    onError: (error: Error) => {
      toast.error(error.message || "Ошибка")
    },
  })

  const handleSelect = (date: Date | undefined) => {
    if (toggleMutation.isPending) return
    if (!date) return
    // Не даём отмечать будущие дни
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    if (date > today) return

    toggleMutation.mutate(date)
  }

  return (
    <Calendar
      mode="single"
      month={month}
      onMonthChange={setMonth}
      onSelect={handleSelect}
      modifiers={{
        completed: (date) => completedSet.has(toLocalDateString(date)),
      }}
      components={{
        DayButton: CustomDayButton,
      }}
      className="w-full p-0"
      classNames={{
        months: "w-full",
        month: "w-full space-y-3",
        caption: "flex justify-center relative items-center h-10",
        caption_label: "text-sm font-medium",
        nav: "space-x-1 flex items-center",
        nav_button: "h-7 w-7 bg-transparent p-0 opacity-60 hover:opacity-100",
        nav_button_previous: "absolute left-1",
        nav_button_next: "absolute right-1",
        table: "w-full border-collapse",
        head_row: "flex w-full",
        head_cell: "text-muted-foreground flex-1 font-normal text-[0.8rem] text-center",
        row: "flex w-full h-11 mt-1 ",
        cell: "flex-1 h-12 text-center text-sm p-0.5 relative",
        day: "h-full w-full p-0 font-normal",
  }}
      disabled={(date) => {
        const today = new Date()
        today.setHours(23, 59, 59, 999)
        return date > today
      }}
    />
  )
}