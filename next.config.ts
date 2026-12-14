import type { NextConfig } from "next";

/**
 * Origin for the separate Artifact-canvas Next.js deployment.
 * Once `basePath: "/artifacts"` is set in Artifact-canvas's `next.config.ts`,
 * visiting `sudhamshu.com/artifacts` seamlessly serves the infinite canvas
 * on the same domain without colliding with this app's `/_next/static/*` assets.
 */
const ARTIFACTS_ORIGIN = (
  process.env.ARTIFACTS_ORIGIN ?? "https://artifact-canvas-gamma.vercel.app"
).replace(/\/$/, "");

/**
 * Set ARTIFACTS_USE_BASEPATH="true" once Artifact-canvas has `basePath: "/artifacts"` enabled.
 * While false, `/artifacts` rewrites cleanly to the canvas root so links never 404.
 */
const ARTIFACTS_USE_BASEPATH = process.env.ARTIFACTS_USE_BASEPATH === "true";

const nextConfig: NextConfig = {
  devIndicators: false,
  images: {
    unoptimized: false,
  },
  async rewrites() {
    if (ARTIFACTS_USE_BASEPATH) {
      return [
        {
          source: "/artifacts",
          destination: `${ARTIFACTS_ORIGIN}/artifacts`,
        },
        {
          source: "/artifacts/:path*",
          destination: `${ARTIFACTS_ORIGIN}/artifacts/:path*`,
        },
      ];
    }

    return [
      {
        source: "/artifacts",
        destination: `${ARTIFACTS_ORIGIN}/`,
      },
      {
        source: "/artifacts/:path*",
        destination: `${ARTIFACTS_ORIGIN}/:path*`,
      },
    ];
  },
};

export default nextConfig;
