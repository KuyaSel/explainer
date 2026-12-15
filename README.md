# Kuya Sel AI Explainer

Gumawa ng narrated 1920 × 1080 video gamit ang sarili mong mascot, captions at screenshots. Pareho ang local renderer ng Codex at Claude Code. Ang assistant ang tumutulong sa script, timing at layout. Node, Chrome at FFmpeg ang gumagawa ng video.

**Simulan sa [tutorial](docs/TUTORIAL.md)** o buksan ang **Tutorial.html** pagkatapos i-extract ang ZIP. May [prompts](docs/PROMPTS.md), [lesson format](docs/FORMAT.md) at [Mascot Studio](Mascot-Studio.html).

## Quick start sa Windows

I-install ang [Node.js 22 o higit pa](https://nodejs.org/en/download), [FFmpeg at FFprobe](https://ffmpeg.org/download.html) na may libx264 at Chrome o Edge. Buksan ang terminal sa folder na may sel.mjs. Walang npm install o API key na kailangan sa local renderer.

```powershell
node sel.mjs doctor
node sel.mjs demo unang-video --mascot
```

Ang demo ay gumagamit ng naka-install na English Windows voice. Kapag walang available na voice, gamitin ang recorded audio route sa tutorial. Buksan ang projects/unang-video para sa MP4, SRT, lesson.json at preview.html. Sa pag-ulit, gamitin ang `node sel.mjs render unang-video`. Bawat export ay may bagong filename.

## Sa assistant

Buksan ang mismong project root bilang workspace. Magbukas ng bagong session. Sa Codex gamitin ang `$kuya-sel-ai-explainer`. Sa Claude Code gamitin ang `/kuya-sel-ai-explainer`. Kapag hindi lumabas ang shortcut, ituro ang SKILL.md sa project. Sa regular na chat na walang local file access, hindi mapapatakbo ang renderer.

> First time ko. Gamitin ang Kuya Sel AI Explainer. Patakbuhin muna ang doctor at gumawa ng sample gamit si Orbit. Pagkatapos, gabayan mo ako mula sa sarili kong mascot hanggang sa unang video tungkol sa prompts. Tagalog, landscape, 30 seconds.

Ang mga folder ng skill ay [Codex](https://learn.chatgpt.com/docs/build-skills) at [Claude Code](https://code.claude.com/docs/en/skills). Pareho ang nilalaman. Sinubukan sa Windows ang renderer. Hindi pa nasubukan sa live Claude Code session. Gumamit ng recorded audio at itakda ang CHROME sa ibang OS kung kailangan.

## Saklaw ng unang bersyon

- Kasama ang practice mascot na si Orbit, isang robot na iginuhit ng renderer, at suporta sa sarili mong PNG layers.
- Ang galaw ng bibig ay batay sa volume o sa cues na itinakda mo. Walang built-in speech recognition. Ang isang mahabang recording ay nangangailangan ng scene timings.
- Ang simpleng studio ay para sa blankong mukha. Para sa detalyadong character tulad ni Kuya Sel, gamitin ang layers sa FORMAT.md.
- Bawat scene ay may caption at animated na text o static screenshot. Puwede ang music bed. Walang built-in video editor, voice cloning o automatic posting.
- Bagong standalone implementation ito. Hindi nito kailangan ang Talking Explainer, HyperFrames, ElevenLabs o online service sa pag-render. Ang source, prompts at sample ay para sa local project. Walang piniling public distribution license. Tingnan ang NOTICE.md bago i-publish.
- Panatilihin ang projects/ sa labas ng Git. Kasama sa preview ang nakapaloob na artwork. Huwag ipamahagi ang personal na files nang walang pahintulot.

Run `node tools/test.mjs` for the local smoke test. It creates and removes its own temporary test project.
