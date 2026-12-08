"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export default function CreateComicPage() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [coverUrl, setCoverUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const router = useRouter();
  const supabase = createClient();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    // Получаем текущего пользователя
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      setError("Вы должны войти в систему");
      setLoading(false);
      return;
    }

    // Генерируем slug из названия (транслит можно добавить позже, пока просто латиница/цифры)
    const slug = title.toLowerCase().replace(/[^a-z0-9а-яё]+/gi, "-") + "-" + Date.now().toString().slice(-4);

    const { error } = await supabase
      .from("comics")
      .insert({
        title,
        description,
        cover_url: coverUrl || null,
        slug,
        author_id: user.id,
        status: "pending" // Отправляем на модерацию (или draft, если хотите)
      });

    if (error) {
      setError(error.message);
      setLoading(false);
    } else {
      router.push("/catalog");
      router.refresh();
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-900 p-4">
      <div className="w-full max-w-lg bg-zinc-800 rounded-2xl p-8 border border-zinc-700 shadow-xl">
        <h1 className="text-2xl font-bold text-white mb-6">Добавить новый комикс</h1>
        
        {error && (
          <div className="mb-4 p-3 bg-red-900/50 border border-red-500 rounded text-red-200 text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-zinc-400 mb-1">Название</label>
            <input
              type="text" required value={title} onChange={(e) => setTitle(e.target.value)}
              className="w-full px-4 py-2 bg-zinc-900 border border-zinc-700 rounded-lg text-white focus:outline-none focus:border-blue-500"
              placeholder="Например: Человек-паук"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-zinc-400 mb-1">Описание</label>
            <textarea
              required value={description} onChange={(e) => setDescription(e.target.value)}
              className="w-full px-4 py-2 bg-zinc-900 border border-zinc-700 rounded-lg text-white focus:outline-none focus:border-blue-500 h-24 resize-none"
              placeholder="О чем этот комикс?"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-zinc-400 mb-1">Ссылка на обложку (опционально)</label>
            <input
              type="url" value={coverUrl} onChange={(e) => setCoverUrl(e.target.value)}
              className="w-full px-4 py-2 bg-zinc-900 border border-zinc-700 rounded-lg text-white focus:outline-none focus:border-blue-500"
              placeholder="https://example.com/image.jpg"
            />
          </div>

          <button
            type="submit" disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2.5 rounded-lg transition-colors disabled:opacity-50 mt-4"
          >
            {loading ? "Сохранение..." : "Опубликовать"}
          </button>
        </form>
      </div>
    </div>
  );
}