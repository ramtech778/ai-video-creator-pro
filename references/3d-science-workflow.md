# 3D Science Explainer Workflow

How to make science videos like the mosquito-coil / PM2.5 video: dark background, glowing 3D anatomy, particles, X-ray body, lab scenes, shocking numbers as text.

## The formula

1. **Hook with a shocking comparison** (0–3 s): "1 machhar coil = 75 cigarette" — one object, one number, big text.
2. **Show the invisible** (3–15 s): smoke → PM2.5 particles → lungs → blood. The viewer must *see* what they normally cannot.
3. **Zoom journey**: macro (coil) → room (smoke) → body (X-ray) → organ (lungs) → micro (alveoli, blood cells, PM2.5). Each zoom is a scene cut.
4. **End with the consequence + question** (last 5 s): what happens inside, and what should the viewer do? End on a question to drive comments.

## Visual language

| Element | How it looks | How to prompt it |
|---|---|---|
| Background | Pure black / dark teal, floating dust particles | "dark background, floating dust particles, cinematic" |
| X-ray body | Glowing cyan translucent body, orange/red lungs | "translucent X-ray human body, glowing cyan, lungs highlighted orange-red" |
| Smoke | Thin white wisps, slow curl, volumetric light | "thin smoke curling upward, volumetric light, macro" |
| PM2.5 particles | Small dark/golden spheres cluster, floating | "PM2.5 particles, small dark spheres cluster, floating in dark space" |
| Lungs / alveoli | Red-pink grape-like clusters, capillaries | "alveoli clusters, red-pink grape-like sacs with capillaries, 3D medical render" |
| Blood | Red blood cells flowing, yellow particles among them | "red blood cells flowing through vessel, yellow PM2.5 particles, macro 3D" |
| Lab scene | Glass chamber, coil inside, PM meter showing "PM 2.5" | "lab glass chamber with mosquito coil, PM2.5 meter display, cold blue light" |
| Text cards | Bold white, one word in red box, monospace numbers | "bold white text, red highlight box on key word" |

## Scene structure (30 s, 9:16 or 16:9)

| Time | Scene | Camera | Text |
|---|---|---|---|
| 0:00–0:03 | Macro: burning coil, smoke rising | Extreme close-up, slow push-in | "1 MACHHAR COIL" |
| 0:03–0:06 | Coil + cigarettes appearing in a circle around it | Pull-out to wide, orbit | "75 CIGARETTE" (red box) |
| 0:06–0:09 | Lab chamber, PM meter | Static wide → close-up on meter | "LAB STUDY · 2003" / "PM 2.5" |
| 0:09–0:12 | Person sleeping, smoke drifting over them | Slow tilt down, soft focus | "RAAT BHAR ANDAR KYA?" |
| 0:12–0:16 | X-ray body, lungs glowing orange | Slow zoom into chest | (no text — let the visual breathe) |
| 0:16–0:20 | Inside airway: thick dust, cilia stuck | Travelling shot through airway | "MOTI DHOOL" / "ATAK GAYI" |
| 0:20–0:24 | Sieve/filter metaphor, then alveoli swelling red | Cut: macro sieve → alveoli close-up | "CHHALNI PAAR" / "SOOJAN HO SAKTI HAI" |
| 0:24–0:28 | Blood cells + PM2.5 particles | Travelling through vessel | "KHOON TAK" |
| 0:28–0:30 | PM2.5 particle cluster, definition card | Slow push-in, hold | "PM 2.5 — 2.5 MICRON YA CHHOTE" |

## Image → video per scene

1. Generate the still first (Midjourney / Flux / DALL-E / Leonardo — free tiers exist). Check anatomy: lungs must look like lungs, not blobs.
2. Animate with image-to-video (Runway Gen-3, Pika, Kling, Luma): one motion per clip — "smoke curls upward slowly", "camera pushes in", "particles drift".
3. Keep every clip 3–5 s. Longer clips drift and distort.

## Consistency tricks

- Same background (pure black) in every scene = instant consistency.
- Same text style everywhere (bold white + red box highlight).
- Same color code: cyan = body/health, orange/red = danger, gold = particles.
- Reuse the same coil image/object description word-for-word in every prompt.

## Accuracy rules

- Only use numbers the user gave or that you can cite. "75 cigarettes" comes from the comparison shown in the reference video — attribute it, and note it depends on room size, ventilation, and exposure time.
- PM2.5 = particles 2.5 microns or smaller — that is a definition, safe to state.
- Health effects ("soojan / inflammation", "khoon tak") — phrase as "can" / "may", never as certain medical fact, unless the user provides a source.
- If the user wants a claim checked, say what is verified and what is not — do not smooth over the gap.

## Sound design

- 80–100 BPM tense ambient, low drone. Silence under the X-ray body shot (1–2 s of near-silence makes the visual hit harder).
- SFX: soft whoosh on each zoom, deep impact on "75 CIGARETTE", heartbeat (60 BPM) under the lungs/blood scenes.
