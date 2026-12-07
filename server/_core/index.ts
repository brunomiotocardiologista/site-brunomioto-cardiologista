import "dotenv/config";
import { seedDatabase } from "../seed";
import express from "express";
import { createServer } from "http";
import net from "net";
import { createExpressMiddleware } from "@trpc/server/adapters/express";
import { registerOAuthRoutes } from "./oauth";
import { appRouter } from "../routers";
import { createContext } from "./context";
import { serveStatic, setupVite } from "./vite";
import { registerSitemapRoutes } from "../sitemap";
import { registerStorageProxy } from "./storageProxy";

function isPortAvailable(port: number): Promise<boolean> {
  return new Promise(resolve => {
    const server = net.createServer();
    server.listen(port, () => {
      server.close(() => resolve(true));
    });
    server.on("error", () => resolve(false));
  });
}

async function findAvailablePort(startPort: number = 3000): Promise<number> {
  for (let port = startPort; port < startPort + 20; port++) {
    if (await isPortAvailable(port)) {
      return port;
    }
  }
  throw new Error(`No available port found starting from ${startPort}`);
}

async function startServer() {
  const app = express();
  const server = createServer(app);
  // Redirect www → non-www (prevents duplicate content in Google Search)
  app.use((req, res, next) => {
    const host = req.headers.host || "";
    if (host.startsWith("www.")) {
      const newHost = host.slice(4);
      return res.redirect(301, `https://${newHost}${req.originalUrl}`);
    }
    next();
  });

  // Redirect stale/renamed blog slugs → current slugs (301 permanent)
  const SLUG_REDIRECTS: Record<string, string> = {
    "/blog/alimentacao-saudavel-para-o-coracao":
      "/blog/alimentacao-saudavel-para-o-coracao-o-que-a-ciencia-recomenda",
    "/blog/hipertensao-arterial-inimigo-silencioso":
      "/blog/pressao-alta-o-que-e-hipertensao-arterial-e-como-controlar",
    // Endereços antigos que o Search Console listava como 404 (07/12/2026)
    "/blog/hipertensao-arterial-inimigo-silencioso-coracao":
      "/blog/pressao-alta-o-que-e-hipertensao-arterial-e-como-controlar",
    "/blog/infarto-como-reconhecer-sinais-o-que-fazer":
      "/blog/infarto-do-miocardio-sintomas-prevencao-e-o-que-fazer-em-emergencia",
    "/blog/como-funciona-o-eletrocardiograma":
      "/blog/eletrocardiograma-o-que-e-para-que-serve-e-quando-fazer",
    "/blog/check-up-cardiovascular-quando-fazer-o-que-esperar":
      "/blog/check-up-cardiologico-quando-fazer-e-o-que-esperar",
    "/blog/avaliacao-pre-operatoria-o-que-cardiologista-avalia":
      "/blog/avaliacao-pre-operatoria-cardiologica-o-que-e-e-quando-e-necessaria",
  };
  app.use((req, res, next) => {
    const target = SLUG_REDIRECTS[req.path];
    if (target) return res.redirect(301, target);
    next();
  });

  // Configure body parser with larger size limit for file uploads
  app.use(express.json({ limit: "50mb" }));
  app.use(express.urlencoded({ limit: "50mb", extended: true }));
  // Storage proxy for /manus-storage/* paths
  registerStorageProxy(app);
  // OAuth callback under /api/oauth/callback
  registerOAuthRoutes(app);
  // SEO routes (sitemap, robots)
  registerSitemapRoutes(app);

  // tRPC API
  app.use(
    "/api/trpc",
    createExpressMiddleware({
      router: appRouter,
      createContext,
    })
  );
  // development mode uses Vite, production mode uses static files
  if (process.env.NODE_ENV === "development") {
    await setupVite(app, server);
  } else {
    serveStatic(app);
  }

  const preferredPort = parseInt(process.env.PORT || "3000");
  const port = await findAvailablePort(preferredPort);

  if (port !== preferredPort) {
    console.log(`Port ${preferredPort} is busy, using port ${port} instead`);
  }

  server.listen(port, () => {
    console.log(`Server running on http://localhost:${port}/`);
    seedDatabase().catch(console.error);
  });
}

startServer().catch(console.error);
