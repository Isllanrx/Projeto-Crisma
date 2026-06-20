import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Imagens estão em public/imagens/ (local), sem domínios externos
    // next/image funciona nativamente no Vercel sem configuração extra
  },
};

export default nextConfig;
