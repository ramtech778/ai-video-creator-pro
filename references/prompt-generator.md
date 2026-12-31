# Prompt Generator (Text-to-Video & Image-to-Video)

## The formula

Every video prompt needs: **subject + action + environment + camera + lighting + style + duration + aspect**.

> "Extreme close-up of a burning green mosquito coil on a ceramic plate, thin smoke curling upward, dark background with warm orange bokeh, cinematic macro photography, shallow depth of field, slow push-in, photorealistic 3D render, 9:16 vertical, 5 seconds"

## Subject consistency

- Copy the **same subject description word-for-word** into every scene of one video: same character, same object, same colors, same clothes.
- Example character lock: "young man, black jacket, short black hair, same face in every shot".
- Example object lock: "green spiral mosquito coil on a white ceramic plate, glowing orange ember tip".

## Negative prompts (when supported)

```
blurry, distorted, extra fingers, warped text, watermark, low quality,
morphing face, flickering, deformed hands, bad anatomy
```

## Per-tool notes

| Tool | Strength | Prompt tip |
|---|---|---|
| Runway Gen-3/4 | Realistic motion, camera control | Use "Camera: slow push-in" phrasing; keep prompts under 320 chars for best control |
| Pika | Stylized, fast | Add "—motion 3" style intensity words; good for 3D/cartoon |
| Kling | Long clips, consistency | Strong at image-to-video; give it a clean still |
| Veo 3 | Realism + audio | Can generate dialogue/SFX in-prompt; describe sound too |
| Sora | Complex scenes | Long detailed prompts work; one action per clip still applies |
| Luma Dream Machine | Fast, free tier | Good for camera moves from a still |

- **Free tiers change often** — check each tool's current free limit before promising a workflow. Always name a free alternative.
- **Image-to-video beats text-to-video** for consistency: generate the still first, check it, then animate with one motion.

## Prompt patterns

**Macro detail:**
> "Macro shot of [object], [detail], dark background, [light], shallow depth of field, slow [camera move], photorealistic, [aspect], [duration]"

**X-ray / medical:**
> "Translucent X-ray [body part], glowing [color], [organ] highlighted [color], dark background, floating particles, cinematic medical 3D render, slow [camera move], [aspect], [duration]"

**Globe / map:**
> "Spinning Earth from space, camera dives toward [country], country glows [color], satellite imagery, cinematic, [aspect], [duration]" (or use mapcast — see video-editing-pro skill)

**Promo card:**
> "Dark futuristic 3D animation, floating glass card with neon [color] edges, glowing text, depth of field, slow camera orbit, particles, cinematic lighting, [aspect], [duration]"

## Common mistakes

- Two actions in one clip ("he walks in and then jumps") → split into two clips.
- Asking for readable text in the video → render text in CapCut afterwards instead.
- Changing the subject description between scenes → character/object morphs.
- "Cinematic" with no camera or light named → generic output. Always name the move and the light.
