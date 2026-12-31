# AI Video Creator Pro — Claude Skill

A professional AI video creation skill for Claude AI. Plan and produce cinematic 3D science explainers (like the mosquito-coil PM2.5 video), AI Skills showcase promos, and complete Reels/Shorts — with scene-by-scene storyboards, text-to-video and image-to-video prompts, camera movements, lighting, Bengali/Hindi/English voiceovers, sound design, and CapCut editing workflows.

- **Platform:** Claude AI / Claude Code
- **Compatibility:** Android, PC, VPS — **fully mobile-first** (install the ZIP in Claude on your phone, no PC needed)
- **Cost:** Free and open-source tools preferred. No paid APIs required.
- **Languages:** Bengali, Hindi, English (including Roman Bengali / Banglish)

> **Honest limit:** this skill plans, prompts, storyboards and directs. It does not render video itself — the video is generated with AI video tools (Runway, Pika, Kling, Veo, Sora) and edited in CapCut/Alight Motion.

## What it does

1. Creates 3D science explainer workflows (anatomy, particles, X-ray, lab scenes)
2. Creates cinematic AI Skills showcase promos (cards, glow, 3D effects)
3. Generates text-to-video and image-to-video prompts (Runway / Pika / Kling / Veo / Sora)
4. Builds scene-by-scene storyboards with timestamps
5. Directs camera movement and lighting for every shot
6. Writes Bengali, Hindi, and English voiceover scripts, timed to seconds
7. Suggests music and SFX mapped to the timeline
8. Gives CapCut/Alight Motion editing workflows, captions, and grading
9. Explains how to recreate any uploaded reference video
10. **Mobile-only workflow** — install the skill ZIP in Claude on your phone, generate 10 topic ideas, clean up the script, ElevenLabs voiceover, upload audio back and render (no PC, no editor)
11. **Viral hooks** — 10 creators' styles (3D Wala Guru, Creates by Gulshan, Learn with Dev, Codexdash, Ayushpediaa, Ahtysham Afzal, Khaufnama Studio, Horror Tales, Skull Towns, Born in Lore) with hook formulas for science, story, horror, documentary, and lore videos

## Installation

### Claude Code (recommended)

```bash
cp -r ai-video-creator-pro ~/.claude/skills/
# Restart Claude Code — the skill is discovered automatically.
```

### Claude.ai (web / desktop app)

1. Open **Settings → Skills**.
2. Upload the `ai-video-creator-pro` folder (or the ZIP — unzip it first).
3. Start a chat and ask a video question; Claude loads the skill automatically when relevant.

### Verify

> "What video creation skills do you have?"

It should describe AI Video Creator Pro and offer a storyboard, prompts, or a voiceover script.

## File structure

```
ai-video-creator-pro/
├── SKILL.md
├── README.md
├── references/
│   ├── 3d-science-workflow.md   # Science explainers — anatomy, particles, X-ray
│   ├── cinematic-animation.md   # Promo style — cards, glow, 3D, lighting
│   ├── prompt-generator.md      # Text-to-video & image-to-video prompts
│   ├── storyboard.md            # Storyboard method + shot list
│   ├── voiceover.md             # Voiceover scripts (BN / HI / EN)
│   ├── editing-workflow.md      # CapCut assembly, captions, grading, export
│   ├── mobile-workflow.md       # Phone-only workflow — ZIP install to render
│   └── viral-hooks.md           # 10 creators & styles, hook formulas
└── examples/
    ├── science-explainer.md     # Mosquito coil / PM2.5 — full 30s plan
    ├── tire-blowout-explainer.md # Highway tire blowout — full 30s plan
    ├── cheetah-story.md         # Cheetah reintroduction — full 30s plan
    ├── skill-pack-promo.md      # AI Skills pack promo — 30s plan
    └── storyboard-template.md   # Blank template to copy
```

## Example prompts

**Science explainer**

> "Make a 30-second vertical 9:16 3D science explainer video about mosquito coil smoke and PM2.5 — storyboard, prompts, Bengali voiceover, camera movements, SFX, editing instructions. Production-ready."

**Skills promo**

> "Create a 30-second cinematic promo for an AI Skills pack — glowing cards, 3D effects, dark futuristic style."

**Prompts only**

> "Write image-to-video prompts for a 3D lungs animation — smoke particles entering, alveoli close-up, PM2.5 particles in blood."

**Voiceover**

> "Write a Bengali voiceover script for a 30-second science video about mosquito coil smoke, timed to seconds."

## Rules the skill follows

- Never invents details about an uploaded video — observed vs. assumed is always separated.
- Never invents science facts — claims need a source and year.
- Prefers free & open-source tools; always offers a free alternative.
- Android-friendly steps, with PC/VPS equivalents.
- One idea per scene, one visual change every 2–4 seconds, hook in the first 3 seconds.

## License

Free and open source. Use, share, and modify freely.

## V2 — optional local MCP renderer

V2 adds an optional Node.js MCP server in `mcp-server/`:

- FFmpeg environment check
- Still-image + optional audio to MP4 rendering
- FFprobe metadata inspection
- Android/VPS setup notes and an honest capability boundary

**Important:** the MCP renderer assembles prepared still images; it is not an AI video-generation model and does not create motion footage. See [MCP renderer setup](mcp-server/README.md) and [V2 workflow](references/mcp-rendering-v2.md).

### Quick setup

```bash
cd mcp-server
npm install
npm run check
```

Configure the server in an MCP client using the absolute path to `mcp-server/src/index.mjs`. FFmpeg and FFprobe must be installed separately.
