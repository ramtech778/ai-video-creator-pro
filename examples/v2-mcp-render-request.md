# V2 MCP render request example

Create a 12-second vertical science short from four prepared still images.

1. Scene 1: smoke close-up — 2.5 seconds
2. Scene 2: particles in a dark environment — 3 seconds
3. Scene 3: translucent educational anatomy illustration — 3.5 seconds
4. Scene 4: clear closing card — 3 seconds

Assets:
- `/work/scene-01.png`
- `/work/scene-02.png`
- `/work/scene-03.png`
- `/work/scene-04.png`
- `/work/voiceover.wav`

Call `render_slideshow_video` with 1080×1920, 30 fps, and the voiceover file. Then call `inspect_video_file`. Review the resulting MP4 manually before publishing.

This example demonstrates assembly of prepared stills, not generation of the images or animated footage.
