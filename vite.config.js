import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

function decodeAudioUriComponent() {
  const middleware = (req, _res, next) => {
    if (req.url && req.url.startsWith("/audio/")) {
      try {
        const [pathname, search = ""] = req.url.split("?");
        const decodedPath = decodeURIComponent(pathname);
        req.url = search ? encodeURI(decodedPath) + "?" + search : encodeURI(decodedPath);
      } catch {}
    }
    next();
  };

  return {
    name: "decode-audio-uri-component",
    configureServer(server) {
      server.middlewares.use(middleware);
    },
    configurePreviewServer(server) {
      server.middlewares.use(middleware);
    },
  };
}

const isGitHubPages =
  process.env.GITHUB_PAGES === "true" || process.env.DEPLOY_TARGET === "gh-pages";

export default defineConfig({
  base: isGitHubPages ? "/Mythos-India/" : "/",
  plugins: [react(), decodeAudioUriComponent()],
});
