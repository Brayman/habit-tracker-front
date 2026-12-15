import { cn } from "cn"

interface DayProps {
  completed: boolean 
  className?: string            
  title?: string  
  onClick?: any        
}

export function Day (props:DayProps) {
    return (
    <div {...props} className={cn(
                "size-4 rounded-sm",
                props.completed ? "bg-green-500"  : "bg-muted"
              )} />
    )
}