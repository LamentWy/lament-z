import { defineConfig } from "astro/config";

// GitHub Pages 项目站预览在 /lament-z/，绑定根域后改为 /。
// CI 通过仓库变量 BASE_PATH 控制，默认值为项目站路径。
const rawBase = process.env.BASE_PATH || "/";
const base = rawBase === "/" ? "/" : rawBase.replace(/\/+$/, "");

export default defineConfig({
  site: "https://lament-z.com",
  base,
  output: "static",
});
