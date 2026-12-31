#!/usr/bin/env node
import { spawn } from "node:child_process";
import { access, mkdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";

const server = new McpServer({ name: "ai-video-creator-pro", version: "2.0.0" });
const run = (bin, args) => new Promise((resolve, reject) => {
  const child = spawn(bin, args, { stdio: ["ignore", "pipe", "pipe"] });
  let stdout = "", stderr = "";
  child.stdout.on("data", d => stdout += d.toString());
  child.stderr.on("data", d => stderr += d.toString());
  child.on("error", reject);
  child.on("close", code => code === 0 ? resolve({ stdout, stderr }) : reject(new Error(stderr || `${bin} exited with code ${code}`)));
});
const ffmpeg = process.env.FFMPEG_PATH || "ffmpeg";
const ffprobe = process.env.FFPROBE_PATH || "ffprobe";
const exists = async p => { try { await access(p); return true; } catch { return false; } };

server.tool("check_video_environment", "Check whether FFmpeg and FFprobe are installed and accessible.", {}, async () => {
  const checks = {};
  for (const [name, bin] of [["ffmpeg", ffmpeg], ["ffprobe", ffprobe]]) {
    try { const r = await run(bin, ["-version"]); checks[name] = { available: true, version: r.stdout.split("\n")[0] || r.stderr.split("\n")[0] }; }
    catch (e) { checks[name] = { available: false, error: e.message }; }
  }
  return { content: [{ type: "text", text: JSON.stringify(checks, null, 2) }] };
});

server.tool("render_slideshow_video", "Render supplied local scene images into an MP4 using FFmpeg. This is a deterministic editor/rendering tool, not an AI image or video generator.", {
  scenes: z.array(z.object({
    image: z.string().min(1).describe("Absolute or relative local image path"),
    duration_seconds: z.number().min(0.5).max(60)
  })).min(1).max(80),
  output: z.string().min(1).describe("Output MP4 path"),
  width: z.number().int().min(256).max(3840).default(1080),
  height: z.number().int().min(256).max(3840).default(1920),
  fps: z.number().int().min(12).max(60).default(30),
  audio: z.string().optional().describe("Optional local audio file path"),
  audio_volume: z.number().min(0).max(2).default(1)
}, async ({ scenes, output, width, height, fps, audio, audio_volume }) => {
  const resolved = scenes.map(s => ({ image: path.resolve(s.image), duration_seconds: s.duration_seconds }));
  for (const s of resolved) if (!(await exists(s.image))) throw new Error(`Scene image not found: ${s.image}`);
  if (audio && !(await exists(path.resolve(audio)))) throw new Error(`Audio file not found: ${path.resolve(audio)}`);
  const target = path.resolve(output);
  await mkdir(path.dirname(target), { recursive: true });
  const args = ["-y"];
  for (const s of resolved) args.push("-loop", "1", "-t", String(s.duration_seconds), "-i", s.image);
  if (audio) args.push("-i", path.resolve(audio));
  const filters = resolved.map((_, i) =>
    `[${i}:v]scale=${width}:${height}:force_original_aspect_ratio=decrease,pad=${width}:${height}:(ow-iw)/2:(oh-ih)/2,setsar=1,fps=${fps},format=yuv420p[v${i}]`
  );
  filters.push(resolved.map((_, i) => `[v${i}]`).join("") + `concat=n=${resolved.length}:v=1:a=0[outv]`);
  args.push("-filter_complex", filters.join(";"), "-map", "[outv]");
  if (audio) args.push("-map", `${resolved.length}:a:0`, "-af", `volume=${audio_volume}`, "-shortest");
  args.push("-c:v", "libx264", "-preset", "medium", "-crf", "20", "-movflags", "+faststart");
  if (audio) args.push("-c:a", "aac", "-b:a", "192k");
  else args.push("-an");
  args.push(target);
  const r = await run(ffmpeg, args);
  return { content: [{ type: "text", text: JSON.stringify({ success: true, output: target, scenes: resolved.length, width, height, fps, log_tail: r.stderr.slice(-1800) }, null, 2) }] };
});

server.tool("inspect_video_file", "Read technical metadata for a local video using FFprobe.", {
  video: z.string().min(1)
}, async ({ video }) => {
  const target = path.resolve(video);
  if (!(await exists(target))) throw new Error(`Video not found: ${target}`);
  const r = await run(ffprobe, ["-v", "error", "-show_entries", "format=duration,size,format_name:stream=codec_type,codec_name,width,height,r_frame_rate", "-of", "json", target]);
  return { content: [{ type: "text", text: r.stdout }] };
});

const transport = new StdioServerTransport();
await server.connect(transport);
