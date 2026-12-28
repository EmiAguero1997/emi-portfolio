/** @type {import('next').NextConfig} */
const nextConfig = {
  // The old pages are now sections of the home page.
  async redirects() {
    return [
      { source: "/experience", destination: "/#experience", permanent: false },
      { source: "/contact", destination: "/#contact", permanent: false },
    ];
  },
};

export default nextConfig;
