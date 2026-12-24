import { cn } from "cn"

interface DayProps {
  status: string
  className?: string
  title?: string
  onClick?: () => void
}

const daySatus= {
  completed: "bg-emerald-400",
  disabled: "border-solid border-1",
  missed: "bg-muted",
  current: "border-solid border-1 border-emerald-400",
  paused: ""
}

export function Day({ status, className, title, onClick }: DayProps) {
  return (
    <div
      title={title}
      onClick={onClick}
      className={cn(
        "size-4 rounded-sm cursor-pointer transition-colors",
        daySatus[status],
        className
      )}
    />
  )
}

