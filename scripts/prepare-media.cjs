/* Run from the repository root:
 * node scripts/prepare-media.cjs "<source folder>" "<temporary tool directory>"
 * Originals are never modified. Uses existing sharp plus temporary ffmpeg tools.
 */
const fs = require("node:fs");
const path = require("node:path");
const { execFileSync } = require("node:child_process");
const sharp = require("../frontend/node_modules/sharp");
const curation = require("./media-curation.json");
const [sourceRoot, toolRoot] = process.argv.slice(2);
if (!sourceRoot || !toolRoot) throw new Error("Pass the original media folder and temporary ffmpeg tool directory.");
const ffmpeg = require(path.join(toolRoot, "node_modules/ffmpeg-static"));
const ffprobe = require(path.join(toolRoot, "node_modules/ffprobe-static")).path;
const root = path.resolve(__dirname, "..");
const output = path.join(root, "frontend/public/media");
for (const dir of ["videos", "posters", "graphics"]) fs.mkdirSync(path.join(output, dir), { recursive: true });
for (const dir of ["frontend/lib", "docs"]) fs.mkdirSync(path.join(root, dir), { recursive: true });
function probe(file) {
  return JSON.parse(execFileSync(ffprobe, ["-v", "error", "-show_format", "-show_streams", "-of", "json", file], { encoding: "utf8" }));
}
function current(file, source) {
  return fs.existsSync(file) && fs.statSync(file).mtimeMs >= fs.statSync(source).mtimeMs;
}
async function main() {
  const videos = [], graphics = [];
  for (const item of curation.videos) {
    const { folder, file, posterTime, ...details } = item;
    const input = path.join(sourceRoot, folder, file);
    const original = probe(input);
    const target = path.join(output, "videos", item.id + ".mp4");
    if (!current(target, input)) {
      console.log("Encoding " + file);
      execFileSync(ffmpeg, ["-hide_banner", "-loglevel", "error", "-y", "-i", input, "-map", "0:v:0", "-map", "0:a:0?", "-vf", "scale=w='min(1280,iw)':h='min(1280,ih)':force_original_aspect_ratio=decrease:force_divisible_by=2", "-c:v", "libx264", "-preset", "medium", "-crf", "23", "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "128k", "-movflags", "+faststart", "-threads", "2", target], { stdio: ["ignore", "ignore", "pipe"] });
    }
    const poster = path.join(output, "posters", item.id + ".webp");
    if (!current(poster, input)) {
      const frame = execFileSync(ffmpeg, ["-hide_banner", "-loglevel", "error", "-ss", String(posterTime), "-i", input, "-frames:v", "1", "-f", "image2pipe", "-vcodec", "mjpeg", "pipe:1"], { maxBuffer: 20 * 1024 * 1024 });
      await sharp(frame).resize({ width: 1280, height: 1280, fit: "inside", withoutEnlargement: true }).webp({ quality: 86 }).toFile(poster);
    }
    const optimized = probe(target);
    const stream = optimized.streams.find(s => s.codec_type === "video");
    videos.push({ ...details, src: "/media/videos/" + item.id + ".mp4", poster: "/media/posters/" + item.id + ".webp", width: stream.width, height: stream.height, duration: Number(optimized.format.duration), aiAssisted: folder === "Other Video Editing" });
    item.originalBytes = Number(original.format.size);
    item.bytes = fs.statSync(target).size;
    item.width = stream.width; item.height = stream.height;
  }
  for (const item of curation.graphics) {
    const { folder, file, ...details } = item;
    const input = path.join(sourceRoot, folder, file);
    const target = path.join(output, "graphics", item.id + ".webp");
    if (!current(target, input)) await sharp(input).rotate().resize({ width: 2200, height: 2200, fit: "inside", withoutEnlargement: true }).webp({ quality: 92 }).toFile(target);
    const meta = await sharp(target).metadata();
    graphics.push({ ...details, src: "/media/graphics/" + item.id + ".webp", width: meta.width, height: meta.height });
    item.originalBytes = fs.statSync(input).size; item.bytes = fs.statSync(target).size;
    item.width = meta.width; item.height = meta.height;
  }
  fs.writeFileSync(path.join(root, "frontend/lib/media-manifest.json"), JSON.stringify({ videos, graphics }, null, 2) + "\n");
  const all = [...curation.videos, ...curation.graphics];
  const original = all.reduce((sum, item) => sum + item.originalBytes, 0);
  const optimized = all.reduce((sum, item) => sum + item.bytes, 0);
  const lines = ["# Media inventory", "", "Originals remain in the user-provided source folder and are never overwritten.", "", "AI provenance: the owner confirmed that all six clips in Other Video Editing contain AI-generated footage. Per-project tool names remain unspecified. Other videos are presented as editing work.", "", "Editorial titles derive from filenames and visible content. Descriptions summarize the output. No client relationship, results, or unverified production process is claimed.", "", "Delivery: H.264/AAC MP4 with fast-start metadata, a maximum 1280 px edge, and original proportions. Graphics: WebP up to 2200 px. Posters: extracted frames.", "", "Original media: " + (original / 1048576).toFixed(1) + " MiB. Optimized video/graphic copies: " + (optimized / 1048576).toFixed(1) + " MiB (posters excluded).", "", "| Original file | Website title | Dimensions | Web size |", "| --- | --- | --- | --- |", ...all.map(item => "| " + item.folder + "/" + item.file + " | " + item.title + " | " + item.width + " x " + item.height + " | " + (item.bytes / 1048576).toFixed(2) + " MiB |"), ""];
  fs.writeFileSync(path.join(root, "docs/media-inventory.md"), lines.join("\n"));
  console.log(JSON.stringify({ videos: videos.length, graphics: graphics.length, originalMiB: original / 1048576, optimizedMiB: optimized / 1048576 }));
}
main().catch(error => { console.error(error); process.exitCode = 1; });
