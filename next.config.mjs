/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    outputFileTracingIncludes: {
      "*": ["specs/**/*", "content/**/*"]
    }
  }
};

export default nextConfig;
