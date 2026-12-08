import { createClient } from "@/lib/supabase/server";
import Link from "next/link";
import { connection } from "next/server";

export default async function CatalogPage() {
  // Указываем Next.js, что эту страницу нужно рендерить при каждом запросе
  await connection();

  const supabase = await createClient();

  // Запрашиваем комиксы вместе с именем автора
  const { data: comics, error } = await supabase
    .from("comics")
    .select(`
      id, 
      title, 
      slug, 
      description, 
      cover_url, 
      profiles!comics_author_id_fkey(username)
    `)
    .order("created_at", { ascending: false });

  if (error) {
    return (
      <div className="min-h-screen bg-zinc-900 p-8 text-red-400">
        Ошибка загрузки: {error.message}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-900 p-8 text-white">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold">Каталог комиксов</h1>
          <Link 
            href="/create" 
            className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg font-medium transition-colors"
          >
            + Добавить комикс
          </Link>
        </div>

        {!comics || comics.length === 0 ? (
          <p className="text-zinc-400">Пока нет ни одного комикса. Станьте первым автором!</p>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {comics.map((comic) => (
              <Link key={comic.id} href={`/comics/${comic.slug}`} className="group block">
                <div className="aspect-[2/3] relative bg-zinc-800 rounded-xl overflow-hidden border border-zinc-700 group-hover:border-blue-500 transition-colors">
                  {comic.cover_url ? (
                    // Используем обычный img для внешних ссылок, чтобы не настраивать next.config
                    <img 
                      src={comic.cover_url} 
                      alt={comic.title} 
                      className="w-full h-full object-cover" 
                    />
                  ) : (
                    <div className="flex items-center justify-center h-full text-zinc-600 text-sm">
                      Нет обложки
                    </div>
                  )}
                </div>
                <h2 className="mt-3 font-semibold text-lg group-hover:text-blue-400 transition-colors line-clamp-1">
                  {comic.title}
                </h2>
                <p className="text-sm text-zinc-500">
                  {/* Приводим тип any, так как Supabase может возвращать объект или массив в зависимости от связи */}
                  Автор: {(comic.profiles as any)?.username || "Неизвестен"}
                </p>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}