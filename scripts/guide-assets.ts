import { existsSync, readdirSync, readFileSync } from "node:fs";
import sharp from "sharp";
import type { Plugin } from "vite";
import type { Guide } from "../src/lib/guides.ts";

const types: Record<string, string> = {
  png: "image/png", jpg: "image/jpeg", jpeg: "image/jpeg", webp: "image/webp",
  gif: "image/gif", avif: "image/avif", txt: "text/plain; charset=utf-8", sh: "application/x-sh",
};

export interface GuideImage {
  path: string;
  width: number;
  height: number;
  preview: string;
}

// Keep originals in the repository. Only ship the selected encoding.
export async function guideAssets(directory: URL, guides: Guide[]): Promise<Plugin> {
  const files = new Map<string, { source: Buffer; type: string }>();
  const images: Record<string, GuideImage> = {};
  for (const { slug } of guides) {
    const folder = new URL(slug + "/", directory);
    if (!existsSync(folder)) continue;
    for (const file of readdirSync(folder, { withFileTypes: true })) {
      const ext = file.name.split(".").pop()!.toLowerCase();
      if (!file.isFile() || !types[ext] || file.name.startsWith(".")) continue;
      let type = types[ext];
      let source = readFileSync(new URL(file.name, folder));
      const original = "images/guides/" + slug + "/" + file.name;
      let path = original;
      if (type.startsWith("image/") && ext !== "gif") {
        const image = sharp(source);
        const meta = await image.metadata();
        if (!meta.pages || meta.pages === 1) {
          if (["png", "jpg", "jpeg"].includes(ext)) {
            const webp = await image.clone().autoOrient().keepIccProfile()
              .webp({ lossless: ext === "png", quality: 90, effort: 6, smartSubsample: true }).toBuffer();
            if (webp.length < source.length) {
              source = webp;
              path = original.replace(/\.[^.]+$/, ".webp");
              type = types.webp;
            }
          }
          const tiny = await image.clone().autoOrient().resize(28, 28, { fit: "inside" })
            .blur(1).webp({ quality: 35 }).toBuffer();
          images[original] = {
            path, width: meta.autoOrient.width, height: meta.autoOrient.height,
            preview: "data:image/webp;base64," + tiny.toString("base64"),
          };
        }
      }
      if (files.has(path)) throw new Error("Duplicate guide asset: " + path);
      files.set(path, { source, type });
    }
  }

  return {
    name: "guide-assets",
    config: () => ({ define: { __GUIDE_IMAGES__: JSON.stringify(images) } }),
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const file = files.get((req.url ?? "").split("?")[0].slice(1));
        if (!file) return next();
        res.setHeader("Content-Type", file.type);
        res.end(file.source);
      });
    },
    generateBundle() {
      if (this.environment.name !== "client") return;
      for (const [fileName, file] of files) {
        this.emitFile({ type: "asset", fileName, source: file.source });
      }
    },
  };
}
