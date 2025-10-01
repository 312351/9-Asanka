import fs from "fs";
import path from "path";

export default function handler(req, res) {
  const dir = path.join(process.cwd(), "public", "Banner");
  const files = fs.readdirSync(dir);

  const banners = files.map(file => `/Banner/${file}`);
  res.status(200).json(banners);
}
