import { Day } from "./day"

interface HabitHeatmapProps {
  completedDates: string[]
  weeks?: number
  color?: string
}

function toLocalDateString(date: Date): string {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, "0")
  const day = String(date.getDate()).padStart(2, "0")
  return `${year}-${month}-${day}`
}

type DayStatus = "completed" | "disabled" | "missed" | "current" | "paused"

export function HabitHeatmap({
  completedDates,
  weeks = 16,
}: HabitHeatmapProps) {
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const todayStr = toLocalDateString(today)

  const getMonday = (date: Date): Date => {
    const d = new Date(date)
    const day = d.getDay()
    const diff = day === 0 ? -6 : 1 - day
    d.setDate(d.getDate() + diff)
    return d
  }

  const currentMonday = getMonday(today)

  const weeksData: { date: string; status: DayStatus }[][] = []

  for (let w = weeks - 1; w >= 0; w--) {
    const monday = new Date(currentMonday)
    monday.setDate(currentMonday.getDate() - w * 7)

    const week: { date: string; status: DayStatus }[] = []

    for (let d = 0; d < 7; d++) {
      const current = new Date(monday)
      current.setDate(monday.getDate() + d)
      current.setHours(0, 0, 0, 0)

      const dateStr = toLocalDateString(current)
      const isFuture = current > today
      const isToday = dateStr === todayStr
      const isCompleted = completedDates.includes(dateStr)

      let status: DayStatus = "missed"

      if (isFuture) {
        status = "disabled"
      } else if (isCompleted) {
        status = "completed"
      } else if (isToday) {
        status = "current"
      }

      week.push({
        date: isFuture ? "" : dateStr,
        status,
      })
    }

    weeksData.push(week)
  }

  return (
    <div className="overflow-x-auto pb-1">
      <div className="inline-flex gap-1">
        {weeksData.map((week, weekIndex) => (
          <div key={weekIndex} className="flex flex-col gap-1">
            {week.map((day, dayIndex) => (
              <Day
                key={day.date || `empty-${weekIndex}-${dayIndex}`}
                title={day.date}
                status={day.status}
                className="size-3.5 sm:size-4 shrink-0"
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}