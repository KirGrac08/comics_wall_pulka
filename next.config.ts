import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    cacheComponents: false, // Отключаем строгую проверку кеша Next.js 16
  },
};

export default nextConfig;