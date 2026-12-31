# AI Video Creator Pro — Local MCP Renderer (V2)

This optional MCP server adds **real local rendering and inspection** to the existing Claude skill. It does not generate AI footage, images, or voiceovers. Claude or another generator creates assets; this server assembles local scene images and optional audio into an MP4 with FFmpeg.

## Requirements

- Node.js 20+
- FFmpeg and FFprobe installed and available on PATH
- Claude Desktop/Claude Code or another MCP client with stdio MCP support

## Install

```bash
cd mcp-server
npm install
npm run check
```

## Claude Desktop MCP configuration

Use the absolute path to this repository and your Node executable:

```json
{
  "mcpServers": {
    "ai-video-creator-pro": {
      "command": "node",
      "args": ["/absolute/path/ai-video-creator-pro/mcp-server/src/index.mjs"]
    }
  }
}
```

Restart the MCP client, then call `check_video_environment`.

## Tools

### check_video_environment
Checks FFmpeg and FFprobe availability.

### render_slideshow_video
Inputs: scene image paths + per-scene durations, output path, dimensions, fps, optional audio. Produces H.264 MP4 with AAC audio when supplied.

Example request:

```json
{
  "scenes": [
    { "image": "/work/scene-01.png", "duration_seconds": 3 },
    { "image": "/work/scene-02.png", "duration_seconds": 4 }
  ],
  "output": "/work/final.mp4",
  "width": 1080,
  "height": 1920,
  "fps": 30,
  "audio": "/work/voiceover.wav"
}
```

### inspect_video_file
Returns FFprobe metadata: duration, size, container, codecs, dimensions and frame rate.

## Android and VPS notes

- Android: use Termux with a compatible FFmpeg build and Node.js, then configure an MCP client that supports local stdio. Claude mobile apps do not automatically expose arbitrary local stdio servers; if unavailable, run the server on a VPS and expose it through a properly secured MCP transport/proxy.
- VPS: install Node.js and FFmpeg, run the server under a process supervisor only if your MCP host supports the chosen transport. This implementation uses stdio; it is not an HTTP server.
- Keep input files and output paths accessible to the process. Never expose an unauthenticated file-rendering endpoint to the public internet.

## Limitations

- This V2 renderer assembles supplied still images into a video. It does not create moving AI footage.
- No external API keys are needed for local rendering.
- The tool returns a failure if FFmpeg exits unsuccessfully; inspect the error before retrying.
- Quality review of visual content remains a human/AI review step; FFprobe only checks technical metadata.
