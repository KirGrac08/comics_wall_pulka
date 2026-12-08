import { createClient } from '@/lib/supabase/server'
import Link from 'next/link'
import LogoutButton from './logout-button'

export default async function UserGreeting() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  return (
    <div className="flex flex-col items-center gap-6">
      <div className="flex flex-col items-center gap-4 p-6 bg-zinc-800 rounded-xl border border-zinc-700 w-80">
        {user ? (
          <>
            <p className="text-green-400 font-medium text-center">Вы вошли как: <br/>{user.email}</p>
            <LogoutButton />
          </>
        ) : (
          <>
            <p className="text-yellow-400 text-center">Вы не авторизованы (Гость)</p>
            <Link href="/login" className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors w-full text-center">
              Войти
            </Link>
          </>
        )}
      </div>

      <Link href="/catalog" className="px-8 py-3 bg-zinc-700 hover:bg-zinc-600 text-white rounded-xl font-medium text-lg transition-colors">
        Перейти в каталог комиксов 📚
      </Link>
    </div>
  )
}