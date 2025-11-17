
/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: ['images.unsplash.com'], // 👈 Add this line
  },
};
export const config = {
  matcher: ["/api/admin/:path*", "/api/user/:path*"],
};

module.exports = nextConfig;