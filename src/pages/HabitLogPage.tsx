import { Marker, MarkerContent, MarkerIcon } from "#components/ui/marker"
import { ArrowClockwiseIcon, ArrowLeft, CheckCircleIcon, NotePencilIcon, QuestionIcon, TrashIcon, XCircleIcon } from "@phosphor-icons/react"
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card"
import { useQuery } from "@tanstack/react-query"
import { getLogs } from "#lib/api"
import { Link } from "react-router-dom"
import { buttonVariants } from "#components/ui/button"
type Event = {
  id: number
  event_type: "completed" | "uncompleted" | "created" | "updated" | "renamed" | "description_changed"
  event_date?: string
  created_at: string
  payload?: { old?: string | null; new?: string | null } | null
}

interface HabitEventTimelineProps {
events: Event[]
}

const eventConfig = {
completed: {
label: "Отмечено",
color: "bg-emerald-500",
ring: "ring-emerald-500/30",
},
uncompleted: {
label: "Снято",
color: "bg-red-500",
ring: "ring-red-500/30",
},
created: {
label: "Создана",
color: "bg-blue-500",
ring: "ring-blue-500/30",
},
updated: {
label: "Обновлена",
color: "bg-amber-500",
ring: "ring-amber-500/30",
},
}


function SmartMarkerContent({event}) {
  switch (event.event_type) {
    case 'completed':
      return (
        <>
          <MarkerIcon>
            <CheckCircleIcon />
          </MarkerIcon>
          <MarkerContent>{`${event.event_date} ${event.habit_name} ${event.event_type}`}</MarkerContent>
        </>
      )
    case 'renamed':
      return (
        <>
          <MarkerIcon>
            <ArrowClockwiseIcon />
          </MarkerIcon>
          <MarkerContent>{`${event.payload.old} ${event.event_type} ${event.habit_name}`}</MarkerContent>
        </>
      )
    case 'description_changed':
      return (
        <>
          <MarkerIcon>
            <NotePencilIcon />
          </MarkerIcon>
          <MarkerContent>{`${event.habit_name} изменено описание`}</MarkerContent>
        </>
      )
    case 'uncompleted':
      return (
        <MarkerIcon>
          <XCircleIcon />
        </MarkerIcon>
      )
    case 'created':
      return (
        <>
          <MarkerIcon>
            <NotePencilIcon />
          </MarkerIcon>
          <MarkerContent>{`${event.habit_name} ${event.event_type}`}</MarkerContent>
        </>
      )
      case 'updated':
      return (
        <MarkerIcon>
          <ArrowClockwiseIcon />
        </MarkerIcon>
      )
    case 'deleted':
      return (
        <>
          <MarkerIcon>
            <TrashIcon />
          </MarkerIcon>
          <MarkerContent>{`${event.habit_name} ${event.event_type}`}</MarkerContent>
        </>
      )
    default:
      return (
        <>
          <MarkerIcon>
            <QuestionIcon />
          </MarkerIcon>
          <MarkerContent>{`${event.habit_name} unknown event type ${event.event_type}`}</MarkerContent>
        </>
      )
  }
}

export function HabitEventTimeline({ events }: HabitEventTimelineProps) {

const { data: logs = [], isLoading, error } = useQuery<Habit[]>({
    queryKey: ["logs"],
    queryFn: getLogs,
  })

if (!logs.length) {
return (
<Card>
<CardHeader>
</CardHeader>
<CardContent>
<p className="text-sm text-muted-foreground">Пока нет событий</p>
</CardContent>
</Card>
)
}

return (
<Card>
  <CardHeader className="flex justify-between">
    <Link to="/" className={buttonVariants({ variant: "ghost", size: "icon" })}>
            <ArrowLeft />
    </Link>
    <CardTitle className="text-base">История</CardTitle>
  </CardHeader>
  {logs.map((event, index) => {
    const config = eventConfig[event.event_type] || eventConfig.updated
    const isLast = index === logs.length - 1
      return (
          <Marker key={event.id}>
            <SmartMarkerContent event={event} />
          </Marker>
        )
      })}
</Card>
)
}