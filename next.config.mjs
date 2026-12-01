/** @type {import('next').NextConfig} */
const nextConfig = {
  // The original site is hosted on GitHub Pages, so export a fully static site.
  output: 'export',
  trailingSlash: true,
};

export default nextConfig;
