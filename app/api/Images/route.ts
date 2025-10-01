import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

export async function GET() {
  const imagesDir = path.join(process.cwd(), "public/images");
  const files = fs.readdirSync(imagesDir);

  console.log("Files found on server:", files); // 🔹 cek server

  const images = files
    .filter((f) => f.match(/\.(jpg|jpeg|png|gif|webp)$/i))
    .map((f) => `/images/${f}`);

  return NextResponse.json(images);
}
