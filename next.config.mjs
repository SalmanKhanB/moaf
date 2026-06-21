/** @type {import('next').NextConfig} */
const nextConfig = {
  async rewrites() {
    return [
      {
        source: '/ryd/01/aryd/62846i.pdf',
        destination: '/moaf.pdf',
      },
    ]
  },
};

export default nextConfig;
