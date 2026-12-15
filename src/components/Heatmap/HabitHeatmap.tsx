import { useState } from "react"
import { Day } from "./day"
import { cn } from "cn"

interface HabitHeatmapProps {
  completedDates: string[] // массив дат в формате "2025-12-11"
  weeks?: number            // сколько недель показывать (по умолчанию 12)
  color?: string            // цвет закрашенных клеток
}

export function HabitHeatmap({ 
  completedDates, 
  weeks = 12, 
  color = "bg-green-500" 
}: HabitHeatmapProps) {
  const today = new Date()
  const days: { date: string; completed: boolean }[] = []

  const [completed, setCompleted] = useState(false)
  // Генерируем последние N недель
  for (let i = weeks * 7 - 1; i >= 0; i--) {
    const d = new Date(today)
    d.setDate(today.getDate() - i)
    const dateStr = d.toISOString().split("T")[0]
    days.push({
      date: dateStr,
      completed: completedDates.includes(dateStr),
    })
  }

  // Разбиваем на недели (колонки)
  const weeksData = []
  for (let i = 0; i < days.length; i += 7) {
    weeksData.push(days.slice(i, i + 7))
  }

  return (
    <div className="flex gap-1">
      {weeksData.map((week, weekIndex) => (
        <div key={weekIndex} className="flex flex-col gap-1">
          {week.map((day) => (
            <Day
              key={day.date}
              title={day.date}
              completed={completed}
              onClick={() => setCompleted(!completed)}
              className={cn(
                "size-4 rounded-sm",
                day.completed ? color : "bg-muted"
              )}
            />
          ))}
        </div>
      ))}
    </div>
  )
}