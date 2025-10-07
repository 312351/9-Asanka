import { NextRequest, NextResponse } from "next/server";
import fs from "fs";
import path from "path";

export const runtime = "nodejs";

// 📁 GET => melihat isi folder
export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const folder = searchParams.get("folder") || "";

  try {
    const basePath = path.join(process.cwd(), "public");
    const targetPath = path.join(basePath, folder);

    if (!fs.existsSync(targetPath)) {
      return NextResponse.json({ error: "Folder not found" }, { status: 404 });
    }

    const items = fs.readdirSync(targetPath, { withFileTypes: true });

    const result = items.map((item) => ({
      name: item.name,
      type: item.isDirectory() ? "folder" : "file",
      path: path.join(folder, item.name).replace(/\\/g, "/"),
    }));

    return NextResponse.json({ items: result });
  } catch (err) {
    console.error("Explorer error:", err);
    return NextResponse.json({ error: "Failed to read folder" }, { status: 500 });
  }
}

// 🆕 POST => membuat folder baru
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { folder = "", name } = body;

    if (!name || /[<>:"/\\|?*\x00-\x1F]/.test(name)) {
      return NextResponse.json({ error: "Invalid folder name" }, { status: 400 });
    }

    const basePath = path.join(process.cwd(), "public");
    const newFolderPath = path.join(basePath, folder, name);

    if (fs.existsSync(newFolderPath)) {
      return NextResponse.json({ error: "Folder already exists" }, { status: 400 });
    }

    fs.mkdirSync(newFolderPath, { recursive: true });

    return NextResponse.json({ success: true, folder: path.join(folder, name).replace(/\\/g, "/") });
  } catch (err) {
    console.error("Create folder error:", err);
    return NextResponse.json({ error: "Failed to create folder" }, { status: 500 });
  }
}
