/** @type {import('next').NextConfig} */
const nextConfig = {
  // the project keeps its agent instructions in CLAUDE.md; next dev would otherwise write AGENTS.md
  agentRules: false,
  experimental: {
    agentUpgrade: false,
  },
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
