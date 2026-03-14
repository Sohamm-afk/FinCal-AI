/** @type {import('next').NextConfig} */
const nextConfig = {
  // Skip static generation for pages that use external requests at build time
  staticPageGenerationTimeout: 120,
};

export default nextConfig;
