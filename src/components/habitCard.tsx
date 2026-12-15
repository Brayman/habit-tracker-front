import { Card, CardHeader, CardTitle, CardContent } from "./ui/card";
import { Badge } from "./ui/badge"
import { HabitHeatmap } from "./Heatmap/HabitHeatmap";

export function HabbitCard () {
    const habit = {
        name: "всякое",
        streak: 3
    }
    const completedDates = [
    "2026-12-10",
    "2026-12-09",
    "2026-12-08",
    "2026-12-05",
  ]
    return (
        <Card>
            <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="text-lg">{habit.name}</CardTitle>
        <Badge variant="outline">
          🔥 {habit.streak}
        </Badge>
      </CardHeader>
      <CardContent>
        <HabitHeatmap 
          completedDates={completedDates} 
          weeks={16}
          color="bg-emerald-500"
        />
      </CardContent>
    </Card>
    )
}

