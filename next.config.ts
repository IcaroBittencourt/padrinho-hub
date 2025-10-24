import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Configurações de desenvolvimento
  reactStrictMode: true,
  
  // Otimizações de performance
  compress: true,
  
  // Configurações de imagens (adicione domínios conforme necessário)
  images: {
    remotePatterns: [
      // Adicione aqui os domínios de imagens externas que você vai usar
      // {
      //   protocol: 'https',
      //   hostname: 'exemplo.com',
      // },
    ],
  },
  
  // Variáveis de ambiente públicas
  env: {
    NEXT_PUBLIC_APP_NAME: process.env.NEXT_PUBLIC_APP_NAME,
    NEXT_PUBLIC_APP_URL: process.env.NEXT_PUBLIC_APP_URL,
  },
};

export default nextConfig;

