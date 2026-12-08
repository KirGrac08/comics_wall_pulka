import { Suspense } from 'react'
import UserGreeting from './user-greeting'

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24 bg-zinc-900 text-white">
      <h1 className="text-4xl font-bold mb-8">Читалка Комиксов 🚀</h1>
      
      {/* Оборачиваем динамический компонент в Suspense */}
      <Suspense fallback={<p className="text-zinc-400">Загрузка статуса...</p>}>
        <UserGreeting />
      </Suspense>
    </main>
  )
}