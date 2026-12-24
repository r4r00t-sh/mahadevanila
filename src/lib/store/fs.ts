import { mkdir } from "node:fs/promises";
import path from "node:path";

export const DATA_DIR = path.join(process.cwd(), "data");
export const UPLOAD_DIR = process.env.UPLOAD_DIR?.trim() || path.join(DATA_DIR, "uploads");

export async function ensureDataDirs() {
  await mkdir(UPLOAD_DIR, { recursive: true });
}
