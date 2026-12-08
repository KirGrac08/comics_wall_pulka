import { Suspense } from "react";
import Link from "next/link";
import ComicsList from "./comics-list";

// Эта строка теперь сработает, так как мы отключили cacheComponents
export const instant = false; 

export default function CatalogPage() {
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

        <Suspense fallback={<p className="text-zinc-400">Загрузка комиксов...</p>}>
          <ComicsList />
        </Suspense>
      </div>
    </div>
  );
}