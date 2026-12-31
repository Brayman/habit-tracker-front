const API_URL = import.meta.env.VITE_API_URL

export type Habit = {
  id: number
  name: string
  description?: string | null
  completed_dates?: string[]
  current_streak: number
  longest_streak: number
}

export async function getHabits(): Promise<Habit[]> {
  const res = await fetch(`${API_URL}/habits/`)
  if (!res.ok) throw new Error("Не удалось загрузить привычки")
  return res.json()
}

export async function getLogs(): Promise<Habit[]> {
  const res = await fetch(`${API_URL}/logs/`)
  if (!res.ok) throw new Error("Не удалось загрузить журнал")
  return res.json()
}

export async function createHabit(name: string, description?: string | null) {
  const res = await fetch(`${API_URL}/habits/`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, description }),
  })
  if (!res.ok) throw new Error("Ошибка создания")
  return res.json()
}

export async function updateHabit(id: number, data: { name?: string; description?: string | null}) {
  const res = await fetch(`${API_URL}/habits/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  })
  if (!res.ok) throw new Error("Ошибка обновления")
    return res.json()
}

export async function markToday(habitId: number) {
  const today = new Date().toISOString().split("T")[0] // YYYY-MM-DD
  const res = await fetch(`${API_URL}/habits/${habitId}/completions/`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ date: today }),
  })
  if (!res.ok) {
    const err = await res.json().catch(() => ({}))
    throw new Error(err.detail || "Не удалось отметить день")
  }
  return res.json()
}

export async function markDay(habitId: number, date: string) {
  const res = await fetch(`${API_URL}/habits/${habitId}/completions/`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ date }),
  })
  if (!res.ok) {
    const err = await res.json().catch(() => ({}))
    throw new Error(err.detail || "Не удалось отметить день")
  }
  return res.json()
}

export async function unmarkToday(habitId: number) {
  const today = new Date().toISOString().split("T")[0] // YYYY-MM-DD
  
  const res = await fetch(`${API_URL}/habits/${habitId}/completions/${today}`, {
    method: "DELETE",
  })

  if (!res.ok) {
    const err = await res.json().catch(() => ({}))
    throw new Error(err.detail || "Не удалось снять отметку")
  }

  return res.json()
}

export async function getHabit(habitId: number): Promise<Habit> {
  const res = await fetch(`${API_URL}/habits/${habitId}`)
  if (res.status === 404) throw new Error("Привычка не найдена")
  if (!res.ok) throw new Error("Не удалось загрузить привычку")
  return res.json()
}


export async function unmarkDay(habitId: number, date: string) {
  const res = await fetch(`${API_URL}/habits/${habitId}/completions/${date}`, {
    method: "DELETE",
  })
  if (!res.ok) {
    const err = await res.json().catch(() => ({}))
    throw new Error(err.detail || "Не удалось снять отметку")
  }
  return res.json()
}

export async function deleteHabit(habitId: number) {
  const res = await fetch(`${API_URL}/habits/${habitId}`, {method: "DELETE"})
  if (!res.ok) throw new Error('deleting habit error')    
  
  return res.json()
}