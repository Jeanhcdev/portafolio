/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    // Esta línea es la clave: le dice a Next.js cómo tratar a next-intl
    // para que sea compatible con el nuevo motor de compilación.
    serverComponentsExternalPackages: ['next-intl']
  }
};

module.exports = nextConfig;