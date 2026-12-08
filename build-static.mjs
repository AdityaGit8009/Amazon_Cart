import { copyFile, lstat, mkdir, realpath, rm } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = await realpath(fileURLToPath(new URL(".", import.meta.url)));
const output = join(root, "dist");

// Keep the published file list explicit. Add new public assets here.
const publicFiles = [
  "61McAP1cPML._SX679_.jpg",
  "ama1.jpeg",
  "amaz.png",
  "amazon-cart-empty.png",
  "amazon-pay_5968269.png",
  "amz cart.png",
  "bootstrap.bundle.min.js",
  "bootstrap.css",
  "im2.jpg",
  "im3.jpg",
  "im4.jpg",
  "im5.jpg",
  "im6.jpg",
  "img2.jpg",
  "index.html",
  "logo1.png",
  "logoamz.png",
  "screenst.jpeg",
  "starrating.png",
  "strating.png",
  "style.css",
  "tiranga.png",
  "vsx_sprite_2x.png"
];

const existingOutput = await lstat(output).catch((error) => {
  if (error.code === "ENOENT") return null;
  throw error;
});
if (existingOutput && (!existingOutput.isDirectory() || (await realpath(output)) !== output)) {
  throw new Error("Expected dist to be a regular build directory");
}
await rm(output, { recursive: true, force: true });
for (const file of publicFiles) {
  const source = join(root, file);
  if ((await realpath(source)) !== source || !(await lstat(source)).isFile()) {
    throw new Error(`Expected a regular file in the repository: ${file}`);
  }
  const target = join(output, file);
  await mkdir(dirname(target), { recursive: true });
  await copyFile(source, target);
}
