/** @type {import('next').NextConfig} */

const nextConfig = {
  reactStrictMode: true,
  distDir: "build",
  images: {
    domains: [
      "alipayobjects.com",
      "mocky.io",
      "deviantart.com",
      "w3schools.com",
      "firebasestorage.googleapis.com",
    ],
    loader: "custom",
    path: "/",
  },
  webpack: (config, { isServer }) => {
    // Fix for fontkit and other packages with SWC helpers issues
    config.resolve.alias = {
      ...config.resolve.alias,
      "@swc/helpers/_/_define_property": "@swc/helpers/lib/_define_property.js",
    };

    // Handle module resolution for problematic packages
    config.resolve.fallback = {
      ...config.resolve.fallback,
      fs: false,
      path: false,
      crypto: false,
    };

    return config;
  },
};

module.exports = nextConfig;
