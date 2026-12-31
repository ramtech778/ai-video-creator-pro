# V2 — MCP rendering workflow

## Capability boundary

AI Video Creator Pro has two distinct stages:

1. **Creative generation:** Claude plans the story, creates shot prompts, image prompts, voiceover, captions and sound design. External image/video/TTS models may be needed to create the assets.
2. **Local rendering:** the optional MCP server uses FFmpeg to assemble user-provided local still images and audio into MP4, and FFprobe to inspect technical metadata.

Do not claim that the MCP server generates AI video. Its current renderer makes a still-image sequence with audio. Moving clips, transitions, subtitles and generated footage are future capabilities unless another installed tool provides them.

## Recommended production pipeline

1. Confirm platform, audience, language, duration and aspect ratio.
2. Build a storyboard with shot IDs and exact durations.
3. Generate or source one image per shot; keep character/object descriptions consistent.
4. Create voiceover and licensed music/SFX.
5. Review every asset for relevance, continuity, text artifacts and rights.
6. Run `check_video_environment`.
7. Use `render_slideshow_video` with scene images in storyboard order.
8. Run `inspect_video_file`; confirm duration, resolution, frame rate and codecs.
9. Watch the MP4 on mute and with audio. Check crop, black frames, text readability, audio clipping and pacing.
10. If any check fails, revise assets/timing and render again.

## Default presets

| Use | Aspect | Resolution | FPS |
|---|---:|---:|---:|
| Reels / Shorts | 9:16 | 1080×1920 | 30 |
| YouTube | 16:9 | 1920×1080 | 30 |
| Square social | 1:1 | 1080×1080 | 30 |

Use the output dimensions as explicit width/height. Do not silently crop important subjects.

## Quality gate

Before delivery, verify:

- All scene image files exist and are in the intended order.
- Total duration matches the storyboard within a reasonable tolerance.
- The output opens and FFprobe can read it.
- Resolution and frame rate match the target platform.
- Voiceover is audible and not clipped; music does not overpower speech.
- No unintended blank frames, missing assets, watermarks or unlicensed tracks.
- Science statements are sourced and dated; medical claims are not presented as diagnosis or treatment advice.

Report technical checks separately from subjective visual checks. Never label a video “quality passed” based on FFprobe alone.
