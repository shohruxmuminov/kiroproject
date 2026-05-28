// Lightweight local-disk uploader. In production you can swap to Cloudinary/Firebase Storage.
import { writeFile, mkdir } from "fs/promises";
import path from "path";
import { v4 as uuid } from "uuid";

const UPLOAD_ROOT = path.join(process.cwd(), "public", "uploads");

export async function saveBufferAsFile(buffer, originalName, subdir = "") {
  const ext = path.extname(originalName || "") || "";
  const safeName = `${uuid()}${ext}`;
  const targetDir = path.join(UPLOAD_ROOT, subdir);
  await mkdir(targetDir, { recursive: true });
  const fullPath = path.join(targetDir, safeName);
  await writeFile(fullPath, buffer);
  const publicPath = `/uploads/${subdir ? subdir + "/" : ""}${safeName}`.replace(/\\/g, "/");
  return publicPath;
}

export async function saveFormFile(file, subdir = "") {
  if (!file || typeof file === "string") return null;
  const arr = await file.arrayBuffer();
  return saveBufferAsFile(Buffer.from(arr), file.name, subdir);
}
