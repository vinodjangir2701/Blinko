 const apiUrl = process.env.NEXT_PUBLIC_BASE_API_URL || "http://localhost:5000/";

/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  reactCompiler: true,
  images: {
    remotePatterns: [new URL("/**", apiUrl)],
  },
};

export default nextConfig;

