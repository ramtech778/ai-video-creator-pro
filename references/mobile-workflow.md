# Mobile Workflow (Claude AI on Phone — No PC, No Editor)

How to make viral animated videos fully on a mobile phone, using Claude AI + a skill ZIP + ElevenLabs. Based on the walkthrough in "Make Any Viral Animated Videos with Claude AI on Mobile (10 Skills)" (Rebelvids, YouTube).

## Step 1 — Upload & install the skill

1. Open **Claude** on your phone.
2. Tap **+** and upload the skill **.zip** file (e.g. `ai-video-creator-pro.zip`).
3. Send this prompt:

> "Install this skill and generate 10 viral video topic ideas in [Bengali/Hindi/English]."

Claude installs the skill in that chat and returns 10 topics. Pick one.

## Step 2 — Script (and cleanup)

Copy your chosen topic and ask for the duration:

> "Topic: [your topic]. Make a 30-second video script."

**Cleanup prompts (use when needed):**

- If Claude gives an English draft and you want Hindi:
  > "Script ko Hindi mein likho, sirf voiceover lines — koi emotion ya stage direction mat likho."
- If Claude adds emotion/stage directions instead of spoken words only:
  > "Sirf voiceover lines likho. Emotion, stage direction, ya bracket mein kuch mat likho."
- Same in Bengali:
  > "Script ta Banglay likho, sudhu voiceover line — kono emotion ba stage direction likhbe na."

**Script rules the skill follows:** one idea per sentence, hook in the first line, numbers spoken slowly, end on a question or CTA.

## Step 3 — Voiceover (ElevenLabs)

1. Copy the final script into **ElevenLabs** (elevenlabs.io).
2. Pick a voice (Hindi/Bengali/English as needed), generate the audio.
3. Download the audio file to your phone.

Free tier: ElevenLabs has a free plan with a monthly character limit — check the current limit before a long video. Free alternative: record your own voice on the phone (quiet room, 30 cm distance).

## Step 4 — Render prompt

Upload the downloaded audio file into the **same Claude chat** and send:

> "Use the active skill. Render the final video using this voiceover audio. [Optional: add strong sound design.]"

Claude uses the skill's prompts + your voiceover to produce the video assets/plan. Keep the phone aside while it works.

## Timing (from the video)

| Video | Render time |
|---|---|
| 3D explainer, 30 s (tire blowout) | ~30–35 min (plan up to ~1 hour, phone aside) |
| 2D animated story, 30 s (cheetah) | ~20 min |
| Long story video | 13 min 17 s made with a single skill — longer videos are possible, just slower |

## What the skill does on mobile

- The skill is the director: it writes the storyboard, the video prompts, and the voiceover script.
- You do: upload ZIP → pick topic → get script → ElevenLabs voice → upload audio → render.
- No PC, no separate video editor needed for the core flow. Final polish (captions, grade) can be done in CapCut on the same phone — see `references/editing-workflow.md`.

## Tips

- Keep the chat in **one thread** per video — the skill, script, and audio stay together.
- If a render stalls, ask Claude to continue from the last completed scene instead of restarting.
- 30-second videos are the sweet spot for Reels/Shorts; build long videos scene-by-scene, not in one go.
