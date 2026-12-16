---
name: kuya-sel-ai-explainer
description: Create narrated landscape explainers, set up a custom talking mascot from a photo or illustration, align eyes and lips, plan demos, time captions, preview and render MP4 with Kuya Sel AI Explainer. Use for Filipino or English beginner video workflows.
---

Work from the repository containing sel.mjs. Read README.md and docs/TUTORIAL.md when onboarding. Use the same Node commands in Codex and Claude Code. Keep the user’s language and act on completed inputs without repeating questions.

1. Run node sel.mjs doctor. Start with node sel.mjs new <slug> for a fresh topic. Keep source files untouched. For a first working Windows demo use node sel.mjs demo <fresh-slug> --mascot. This produces a sample, not the user's final lesson.
2. Decide which presenter to use. Reuse an approved local profile when available. For a new user offer the included Orbit rig or guide them through Mascot-Studio.html and docs/PROMPTS.md. If image generation is unavailable, supply the exact prompt and accept a PNG. Never send private media to an outside service without authorization. Preserve existing assets.
3. If the user supplies a reference video, transcribe spoken words and flag uncertainties before scripting. Separately analyze timed edits, captions, shot placement, transitions and demonstrations. If transcription is unavailable, say so and use provided captions or a script. Respect attribution, permissions and the user's requested changes. Avoid invented tests or endorsements.
4. Draft a hook, one concrete example, a visible result and a relevant close. Supply narration alone for ElevenLabs. Reuse supplied voice tracks. A single recording needs timestamped scenes in seconds. Ask only for missing creative inputs. For automatic scene boundaries use one clip per scene. Split captions at natural phrases, fit to the measured audio. Keep spoken words and captions consistent.
5. Configure projects/<slug>/lesson.json using docs/FORMAT.md. Use actual screenshots with permission or clearly mark simulations. Keep presenters on the left pointing inward. Use full:true on dense demo scenes. Use expression changes intentionally. Voice energy gives approximate articulation. Use timed cues for precise sounds. Do not promise phonetic analysis.
6. Run node sel.mjs preview <slug>, inspect the preview, then node sel.mjs render <slug>. Verify with node sel.mjs verify "<mp4 path>". Check several frames including blink, first and last syllable, every major scene change and final caption. Fix clipping, duplicated features, offscreen pointing or mistimed copy before delivery. Report untested checks.
7. Return links to MP4 and SRT plus preview and editable lesson. Offer original thumbnail copy, post description and pinned comment. Keep per-project exports and credentials out of Git. Do not post or upload without authorization.

## Version 0.2
For a new workspace run node tools/setup.mjs and explain missing dependencies. Preview expressions in Mascot Studio. Follow docs/FORMAT.md for optional highlight, wordTimes, phones, screenshot focus and zoom. Use accurate scene-relative times when available and disclose estimates. Keep transitions purposeful. Listen for music ducking and lower or mute distracting effects.
