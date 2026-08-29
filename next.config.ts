import path from "node:path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    // Dependencies are hoisted to the `mycore` workspace root one level up, so
    // Turbopack has to treat that directory as the root to resolve them.
    root: path.join(__dirname, ".."),
  },
};

export default nextConfig;
