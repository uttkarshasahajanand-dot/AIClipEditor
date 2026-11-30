import type { NextConfig } from "next";

/**
 * ClipForge is built around one workflow: upload a long video, generate clips, edit them, connect accounts, publish or schedule.
 * Old pages that overlapped the product pages, or described things that are not being built (API, MCP, B-roll, dubbing,
 * audio tools, export, an AI producer), send visitors to the page that matches the workflow.
 */
const to = (source: string, destination: string) => ({ source, destination, permanent: true });

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // Pages that have a direct equivalent
      to("/features/clipanything", "/products/ai-clip-generator"),
      to("/features/captions", "/products/ai-captions"),
      to("/features/ai-reframe", "/products/ai-reframe"),
      to("/features/ai-video-editor", "/products/ai-video-editor"),
      to("/features/calendar", "/products/content-calendar"),
      to("/features/brand-templates", "/business"),
      to("/features/team-workspace", "/business"),
      // Not part of the workflow
      to("/features/ai-producer/:path*", "/products"),
      to("/features/ai-producer", "/products"),
      to("/features/:slug", "/products"),
      to("/features", "/products"),
      to("/tools/:path*", "/products"),
      to("/tools", "/products"),
      to("/api", "/products"),
      to("/mcp/:path*", "/products"),
      to("/mcp", "/products"),
      to("/developers", "/products"),
      to("/roadmap", "/products"),
      to("/resources/customer-stories", "/resources/blog"),
      // Old preview pages and slugs
      to("/resources/help-center", "/resources/help/docs/getting-started"),
      to("/resources/api", "/products"),
      to("/resources/mcp", "/products"),
      to("/resources/mcp-inspiration", "/products"),
      to("/resources/thumbnail-generator", "/products"),
      to("/resources/enhance-speech", "/products"),
      to("/resources/labs", "/products"),
      to("/resources/help/docs/introduction-to-opusclip", "/resources/help/docs/getting-started"),
      to("/business/contact", "/contact"),
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
