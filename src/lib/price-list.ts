import { readdirSync } from "node:fs";
import path from "node:path";

const DOWNLOADS_DIR = path.join(process.cwd(), "public", "downloads");
const ALLOWED = new Set([".pdf", ".docx", ".doc"]);

export function getPriceListHref() {
  try {
    const files = readdirSync(DOWNLOADS_DIR).filter((name) => {
      if (name.startsWith(".")) return false;
      return ALLOWED.has(path.extname(name).toLowerCase());
    });
    const preferred =
      files.find((name) => name.toLowerCase().endsWith(".pdf")) ?? files[0];
    return preferred ? `/downloads/${preferred}` : null;
  } catch {
    return null;
  }
}
