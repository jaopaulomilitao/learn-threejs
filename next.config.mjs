/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "firebasestorage.googleapis.com",
        pathname: "/v0/b/**",
      },
    ],
  },
  typescript: {
    // ignora erros de tipagem durante o build na vercel
    ignoreBuildErrors: true,
  },
};

export default nextConfig;
