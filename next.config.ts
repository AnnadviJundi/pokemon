import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "raw.githubusercontent.com",
        pathname: "/PokeAPI/sprites/**",
      },
      {
        protocol: "https",
        hostname: "raw.githubusercontent.com",
        pathname: "/pokeapi/sprites/**",
      },
      {
        protocol: "https",
        hostname: "assets.pokemon.com",
        pathname: "/assets/**",
      },
    ],
  },
};

export default nextConfig;
