import './App.css'

import { HabitCard } from '#components/habitCard'
import { QueryClient, useQuery } from "@tanstack/react-query"
import { BrowserRouter, Link, Route, Routes } from 'react-router-dom'
import { HabitFormPage } from '#components/CreateHabitDialog'
import { Button } from '#components/ui/button'
import { HabitPage } from './pages/HabitPage'
import { getHabits, type Habit } from '#lib/api'
import { HabitEventTimeline } from './pages/HabitLogPage'
import { FilmScriptIcon } from '@phosphor-icons/react'


export function HomePage() {
  const { data: habits, isLoading, error } = useQuery<Habit[]>({
    queryKey: ["habits"],
    queryFn: getHabits
  })

  return (
    <div className="min-h-screen bg-background p-4 md:p-6 lg:p-8">
      <div className="max-w-5xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-semibold">Мои привычки</h1>
          <Button variant='outline'>
            <Link to="/logs"><FilmScriptIcon/></Link>
          </Button>
          <Button >
            <Link to="/habits/new">Добавить привычку</Link>
          </Button>
        </div>

        {isLoading && <p className="text-muted-foreground">Загрузка...</p>}
        {error && <p className="text-destructive">Ошибка загрузки</p>}

        <div className="space-y-4">
          {habits?.map((habit) => (
            <HabitCard key={habit.id} habit={habit} />
          ))}
        </div>

        {habits?.length === 0 && !isLoading && (
          <p className="text-center text-muted-foreground py-10">
            Пока нет привычек. Создай первую!
          </p>
        )}
      </div>
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/habits/new" element={<HabitFormPage />} />
        <Route path="/habits/:id/edit" element={<HabitFormPage />} />
        <Route path="/habits/:id" element={<HabitPage />} />
        <Route path="/logs" element={<HabitEventTimeline />} />
      </Routes>
    </BrowserRouter>
  )
}
