// Downloads images from Figma. The links expire after 7 days.
import { writeFile, mkdir } from "node:fs/promises";
const base = "https://www.figma.com/api/mcp/asset/";
const nav = "b47bb54c-101e-4d99-b338-2c57ba44de0c/", hero = "2e7c039b-3c61-4f52-b737-1d36fb1e8130/";
const why = "c1e99fea-6e32-4c6f-b86f-3e99661b8ee1/";
const ex = "396b1f54-e620-4010-9021-50e6eb1ff634/", tr = "681c0f8a-3bef-4cb2-b42a-c06b9183f517/";
const files = {
  "knee-card.png": ex + "6fd5eca349908ea5.png",
  "hip.png": ex + "994e22c9c01933ee.png",
  "back.png": ex + "2a851992d7a969b5.png",
  "shoulder.png": ex + "4226f8c0cee21d01.png",
  "ankle.png": ex + "8c64a7ca0c63c900.png",
  "elbow.png": ex + "f5686ed7c8241b83.png",
  "session.png": tr + "94a6959aee36c699.png",
  "pose-a.svg": tr + "63e4dd5e7ddf0497.svg",
  "pose-b.svg": tr + "d41bf2083143251a.svg",
  "knee.png": why + "6e48bbe4799e612c.png",
  "camera.svg": why + "528552c42bc7143c.svg",
  "down.svg": why + "f2aefb703993d5c9.svg",
  "knee-skeleton.svg": why + "8efbf76d518dbda8.svg",
  "logo.svg": nav + "c006033b7eca3bc6.svg",
  "hero.png": hero + "e67ef278b2fe8b7f.png",
  "arrow.svg": hero + "95cdcf44fc6913cc.svg",
  "shield.svg": hero + "e0eb24c6c4155813.svg",
  "skeleton.svg": hero + "851a9cdb0a8b615a.svg",
  "activity.svg": hero + "76f3279efdf5d957.svg",
};
await mkdir("public/assets", { recursive: true });
for (const [name, path] of Object.entries(files)) {
  const res = await fetch(base + path);
  if (!res.ok) { console.error("Failed:", name, res.status); continue; }
  await writeFile("public/assets/" + name, Buffer.from(await res.arrayBuffer()));
  console.log("Saved", name);
}
