import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import path from "path";
// Replit-specific plugin — gracefully skipped when not running on Replit
let runtimeErrorOverlay: (() => import("vite").Plugin) | null = null;
try {
  if (process.env.REPL_ID) {
    runtimeErrorOverlay = (await import("@replit/vite-plugin-runtime-error-modal")).default;
  }
} catch { /* not available outside Replit */ }

const rawPort = process.env.PORT ?? "3000";
const port = Number(rawPort);

if (Number.isNaN(port) || port <= 0) {
  throw new Error(`Invalid PORT value: "${rawPort}"`);
}

const basePath = process.env.BASE_PATH ?? "/";

// Canonical URL resolution order:
//   1. VITE_CANONICAL_URL env var  (custom domain — set this in production secrets)
//   2. First entry in REPLIT_DOMAINS  (auto-set by Replit for every deploy)
//   3. Hard-coded fallback
const replitDomain = process.env.REPLIT_DOMAINS?.split(",")[0]?.trim();
const canonicalUrl =
  process.env.VITE_CANONICAL_URL ||
  (replitDomain ? `https://${replitDomain}` : "https://bookmysquad.in");

export default defineConfig({
  base: basePath,
  plugins: [
    // Inject canonical URL into every %VITE_CANONICAL_URL% token in index.html
    {
      name: "inject-canonical-url",
      transformIndexHtml(html) {
        return html.replaceAll("__CANONICAL_URL__", canonicalUrl);
      },
    },
    react(),
    tailwindcss(),
    ...(runtimeErrorOverlay ? [runtimeErrorOverlay()] : []),
    ...(process.env.NODE_ENV !== "production" &&
    process.env.REPL_ID !== undefined
      ? [
          await import("@replit/vite-plugin-cartographer").then((m) =>
            m.cartographer({
              root: path.resolve(import.meta.dirname, ".."),
            }),
          ),
          await import("@replit/vite-plugin-dev-banner").then((m) =>
            m.devBanner(),
          ),
        ]
      : []),
  ],
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "src"),
      "@assets": path.resolve(import.meta.dirname, "..", "..", "attached_assets"),
    },
    dedupe: ["react", "react-dom"],
  },
  root: path.resolve(import.meta.dirname),
  build: {
    outDir: path.resolve(import.meta.dirname, "dist/public"),
    emptyOutDir: true,
  },
  server: {
    port,
    strictPort: true,
    host: "0.0.0.0",
    allowedHosts: true,
    fs: {
      strict: false,
    },
    proxy: {
      "/api": {
        target: "http://localhost:8080",
        changeOrigin: true,
        secure: false,
      },
    },
  },
  preview: {
    port,
    host: "0.0.0.0",
    allowedHosts: true,
    proxy: {
      "/api": {
        target: "http://localhost:8080",
        changeOrigin: true,
        secure: false,
      },
    },
  },
});
