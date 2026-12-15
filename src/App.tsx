import { useState } from 'react'
import './App.css'

import { HabbitCard } from '#components/habitCard'
import { Card } from '#components/ui/card'

function App() {
  const [count, setCount] = useState(0)

  return (
    <Card className="min-h-screen p-4 md:p-6 lg:p-8">
      <div className="max-w-5xl mx-auto space-y-4">
        <HabbitCard />
        <HabbitCard />
      
    
      
      </div>
    </Card>
  )
}

export default App
