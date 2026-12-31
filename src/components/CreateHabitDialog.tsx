import { useState } from "react"
import { useNavigate, useParams } from "react-router-dom"
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { toast } from "sonner"
import { Button } from "../components/ui/button"
import { Input } from "../components/ui/input"
import { Textarea } from "../components/ui/textarea"
import { Label } from "../components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card"
import { createHabit, updateHabit, getHabit, type Habit } from "#lib/api"

type HabitFormData = {
  name: string
  description: string | null
}

export function HabitFormPage() {
  const { id } = useParams()

  const { data: habit, isLoading, error } = useQuery({
    queryKey: ["habit", id],
    queryFn: () => getHabit(Number(id)),
    enabled: Boolean(id),
  })

  if (id && isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <p>Загрузка...</p>
      </div>
    )
  }

  if (id && error) {
    return <div className="min-h-screen bg-background p-6">{error.message}</div>
  }

  return <HabitForm key={id ?? "new"} id={id} habit={habit} />
}

function HabitForm({ id, habit }: { id?: string; habit?: Habit }) {
  const nav = useNavigate()
  const queryClient = useQueryClient()
  const isEdit = Boolean(id)

  const [name, setName] = useState(habit?.name ?? "")
  const [description, setDescription] = useState(habit?.description ?? "")

  const saveMutation = useMutation({
    mutationFn: (data: HabitFormData) =>
      isEdit ? updateHabit(Number(id), data) : createHabit(data.name, data.description),
    onSuccess: () => {
      toast.success(isEdit ? "Привычка обновлена" : "Привычка создана")
      queryClient.invalidateQueries({ queryKey: ["habits"] })
      queryClient.invalidateQueries({ queryKey: ["logs"] })
      if (isEdit) queryClient.invalidateQueries({ queryKey: ["habit", id] })
      nav("/")
    },
    onError: (error: Error) => toast.error(error.message),
  })

  const isPending = saveMutation.isPending

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim()) {
      toast.error("Введите название")
      return
    }
    saveMutation.mutate({
      name: name.trim(),
      description: description.trim() || null,
    })
  }

  return (
    <div className="min-h-screen bg-background p-4 md:p-6">
      <div className="max-w-md mx-auto">
        <Card>
          <CardHeader>
            <CardTitle>{isEdit ? "Редактировать привычку" : "Новая привычка"}</CardTitle>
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

              <div className="space-y-2">
                <Label htmlFor="description">Описание</Label>
                <Textarea
                  id="description"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Необязательно"
                  rows={3}
                  disabled={isPending}
                />
              </div>

              <div className="flex gap-2 pt-2">
                <Button type="submit" disabled={isPending || !name.trim()}>
                  {isPending ? "Сохранение..." : "Сохранить"}
                </Button>
                <Button type="button" variant="outline" onClick={() => nav("/")} disabled={isPending}>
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