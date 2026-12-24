import { useState } from "react"
import { useNavigate, useParams } from "react-router-dom"
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { Button } from "../components/ui/button"
import { Input } from "../components/ui/input"
import { Label } from "../components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card"
import { toast } from "sonner"

const API_URL = "https://habit-tracker-backend-production-6ade5b4c.up.railway.app"

type Habit = {
    id: number
    name: string
    streak: number
}


export function HabitFormPage() {

    const nav = useNavigate()
    const { id } = useParams()
    const isEdit = Boolean(id)
    const queryClient = useQueryClient()

    const [name, setName] = useState("")
    const {isLoading: isLoadingHabit} = useQuery({
        queryKey: ["habit", id],
        queryFn: async () => {
            const res = await fetch(`${API_URL}/habits/${id}`)
            if (!res.ok) throw new Error("Не удалось загрузить привычку")
            const data: Habit = await res.json()
            setName(data.name)
            return data
        },
        enabled: isEdit,
    })

    const createMutation = useMutation({
    mutationFn: async (habitName: string) => {
      const res = await fetch(`${API_URL}/habits/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: habitName, streak: 0 }),
      })
      if (!res.ok) {
        const err = await res.json().catch(() => ({}))
        throw new Error(err.detail || "Ошибка при создании")
      }
      return res.json()
    },
    onSuccess: () => {
      toast.success("Привычка создана")
      queryClient.invalidateQueries({ queryKey: ["habits"] })
      nav("/")
    },
    onError: (error: Error) => toast.error(error.message),
  })

    const updateMutation = useMutation({
    mutationFn: async (habitName: string) => {
      const res = await fetch(`${API_URL}/habits/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: habitName }),
      })
      if (!res.ok) {
        const err = await res.json().catch(() => ({}))
        throw new Error(err.detail || "Ошибка при обновлении")
      }
      return res.json()
    },
    onSuccess: () => {
      toast.success("Привычка обновлена")
      queryClient.invalidateQueries({ queryKey: ["habits"] })
      queryClient.invalidateQueries({ queryKey: ["habit", id] })
      nav("/")
    },
    onError: (error: Error) => toast.error(error.message),
  })

  const isPending = createMutation.isPending || updateMutation.isPending

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim()) {
      toast.error("Введите название")
      return
    }

    if (isEdit) {
      updateMutation.mutate(name.trim())
    } else {
      createMutation.mutate(name.trim())
    }
  }

  if (isEdit && isLoadingHabit) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <p>Загрузка...</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background p-4 md:p-6">
      <div className="max-w-md mx-auto">
        <Card>
          <CardHeader>
            <CardTitle>
              {isEdit ? "Редактировать привычку" : "Новая привычка"}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">Название</Label>
                <Input
                  id="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Например: Читать 30 минут"
                  disabled={isPending}
                  autoFocus
                />
              </div>

              <div className="flex gap-2 pt-2">
                <Button type="submit" disabled={isPending || !name.trim()}>
                  {isPending ? "Сохранение..." : "Сохранить"}
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => nav("/")}
                  disabled={isPending}
                >
                  Отмена
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}