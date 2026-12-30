import { defineConfig } from "vite";
import { readdirSync } from "node:fs";

// Sampul asli cukup ditaruh di public/assets/covers/<id>.(webp|jpg|png)
const covers: Record<string, string> = {};
for (const f of readdirSync("public/assets/covers")) {
  const m = /^(.+)\.(webp|jpe?g|png)$/i.exec(f);
  if (m) covers[m[1]] = "assets/covers/" + f;
}

export default defineConfig({
  // Relatif, sehingga bisa dibuka di https://semuaide.github.io/loper-koran/
  base: "./",
  define: { __COVERS__: JSON.stringify(covers) },
  build: { outDir: "dist", chunkSizeWarningLimit: 900 },
});
