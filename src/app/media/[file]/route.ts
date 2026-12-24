import { readFile } from "node:fs/promises";
import { NextResponse } from "next/server";
import { uploadPathForMedia } from "@/lib/store/images";

const TYPES: Record<string, string> = {
  jpg: "image/jpeg",
  png: "image/png",
  webp: "image/webp",
};

export async function GET(_request: Request, { params }: { params: Promise<{ file: string }> }) {
  const { file } = await params;
  const filePath = uploadPathForMedia(file);
  if (!filePath) return new NextResponse("Not found", { status: 404 });
  try {
    const bytes = await readFile(filePath);
    const ext = file.split(".").pop() ?? "";
    return new NextResponse(bytes, {
      headers: {
        "Content-Type": TYPES[ext] ?? "application/octet-stream",
        "Cache-Control": "public, max-age=31536000, immutable",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch {
    return new NextResponse("Not found", { status: 404 });
  }
}
