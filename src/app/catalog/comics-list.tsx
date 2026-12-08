import { createClient } from "@/lib/supabase/server";
import Link from "next/link";

export default async function ComicsList() {
  const supabase = await createClient();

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
    return <div className="text-red-400">Ошибка загрузки: {error.message}</div>;
  }

  if (!comics || comics.length === 0) {
    return <p className="text-zinc-400">Пока нет ни одного комикса. Станьте первым автором!</p>;
  }

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {comics.map((comic) => (
        <Link key={comic.id} href={`/comics/${comic.slug}`} className="group block">
          <div className="aspect-[2/3] relative bg-zinc-800 rounded-xl overflow-hidden border border-zinc-700 group-hover:border-blue-500 transition-colors">
            {comic.cover_url ? (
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
            Автор: {(comic.profiles as any)?.username || "Неизвестен"}
          </p>
        </Link>
      ))}
    </div>
  );
}