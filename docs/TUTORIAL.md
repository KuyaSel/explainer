# Mula mascot hanggang MP4

Sa unang practice, gagawin mo ang 3 eksena ng “What is a prompt?” kasama si Orbit. Sa pangalawa, palitan ang larawan, script at boses para sa sarili mong lesson. Sa bawat hakbang, puwede mong ipagawa sa assistant ang mga command at pag-edit ng JSON.

## 01 · Ihanda ang workspace

I-extract ang ZIP sa sariling folder. I-install ang Node.js 22+, FFmpeg kasama ang FFprobe at libx264, at Google Chrome o Edge. Tingnan ang download links sa README.md. Buksan ang folder na may sel.mjs sa Codex o Claude Code. Sa terminal doon patakbuhin ito.

```
node tools/setup.mjs
node sel.mjs doctor
```

Dapat makita ang version ng FFmpeg at FFprobe at ang lokasyon ng browser. Kung hindi nakita ang Chrome, itakda ang CHROME environment variable sa buong path ng browser.

## 02 · Simulan sa assistant

Sa Codex gamitin ang unang command. Sa Claude Code gamitin ang pangalawa. Chat prompt ang mga ito. Ang susunod na mga node command ay para sa terminal.

```
$kuya-sel-ai-explainer First time ko. Gabayan mo ako mula mascot hanggang MP4.
```

```
/kuya-sel-ai-explainer First time ko. Gabayan mo ako mula mascot hanggang MP4.
```

Kung hindi makita ang skill, muling buksan ang session sa project root at sabihin kung saan ang SKILL.md sa .agents/skills/kuya-sel-ai-explainer o .claude/skills/kuya-sel-ai-explainer.

## 03 · Gumawa ng mascot mula sa larawan

Sa Prompts tab, gamitin ang unang prompt kasama ng sariling reference photo. Pumili ng isang malinaw na front-facing PNG. Gamitin ang pangalawang prompt para sa blank face version. I-save ito bilang host.png. Para sa practice, gamitin ang examples/orbit.png. Kung gusto mong manatili ang tunay na detalye ng mata at bibig, gamitin ang advanced na layered workflow sa Format tab.

## 04 · Itapat ang mata at bibig

Buksan ang Mascot-Studio.html sa browser. Piliin ang orbit.png o ang sariling host.png. I-drag ang isang rectangle para sa dalawang mata at kilay. Pagkatapos, i-drag ang mas maliit na rectangle sa lugar ng nakabukang bibig. Subukan ang ibang expression at background para makita kung pantay ang mata at malinis ang gilid. I-click ang Subukan at hintayin ang pagkurap. Ulitin ang pag-drag kung may tabingi. I-save ang mascot.json. Panatilihin ang eksaktong pangalan ng PNG na pinili mo.

Para kay Orbit, ang mata ay nagsisimula sa x 214, y 290 at may sukat na 500 × 173. Ang bibig ay nasa x 353, y 478 at may sukat na 226 × 145. May ready-made na examples/mascot.json para maikumpara.

## 05 · Subukan ang kumpletong demo

Sa Windows na may installed na English desktop voice, patakbuhin ito nang isang beses. Gagamitin ang kasamang Orbit at ready-made coordinates. Para sa robot, alisin ang --mascot at gumamit ng ibang project name.

```
node sel.mjs demo orbit-practice --mascot
```

Buksan ang projects/orbit-practice at panoorin ang MP4. May SRT, editable lesson.json at HTML preview. Kung walang desktop voice o nasa ibang OS ka, dumiretso sa susunod na hakbang.

## 06 · Gumawa ng sarili mong lesson

```
node sel.mjs new unang-prompt
```

Ilagay sa projects/unang-prompt ang host.png at mascot.json mula sa Studio. Kung si Orbit ang gamit, kopyahin ang orbit.png at mascot.json mula sa examples. Ang bawat bagong topic ay may sariling project name. Huwag maglagay ng API keys sa lesson.

## 07 · Isulat ang hook, demo at resulta

Halimbawa, magsimula sa “Bakit napakageneric ng sagot ng AI?” Ipakita ang unang utos na “Sumulat ng caption.” Idagdag ang target audience at bilang ng salita. Ipakita ang aktuwal na sagot o markahan itong halimbawa. Bilangin ang mga salita. Isang ideya sa bawat scene ang pinakamadaling basahin. Para sa reference video, gamitin muna ang transcript at editing analysis prompt.

## 08 · I-record ang voice-over

Kopyahin ang narration lang sa ElevenLabs o mag-record sa phone. Iwasang isama sa voice-over ang timestamps at stage directions. Ito ang puwedeng basahin para sa dalawang scene sa Format tab.

> Ang prompt ang utos na ibinibigay mo sa AI. Idagdag ang paksa at kung para kanino ito.

I-save ang recording bilang voice.mp3 sa projects/unang-prompt. Kung WAV ang recording, gamitin ang .wav sa config. Sa isang mahabang recording, pakinggan kung kailan nagsisimula ang bawat linya. Mas madali para sa baguhan ang isang audio clip bawat scene dahil awtomatikong kukunin ang oras.

## 09 · I-edit ang lesson.json

Kopyahin ang unang JSON sa Format tab at palitan ang laman ng projects/unang-prompt/lesson.json. I-update ang brand at kulay. I-set ang at ng pangalawang scene sa simula ng “Idagdag”. Palitan o alisin ang sample cues. Sa screenshot demo, ilagay ang PNG sa project at gamitin ang image field. Takpan muna ang sensitibong data. Gumamit ng full para sa maliliit na menu.

## 10 · Preview at lip-sync

```
node sel.mjs preview unang-prompt
```

Buksan ang preview.html sa project at pindutin ang Play. Panatilihing magkatabi ang preview.html at _preview.wav. Ang pagkurap ay automatic. Kung nahuhuli ang bibig, maglagay ng cues sa oras ng mismong tunog. Sa M, B at P, gamitin ang closed. Sa A, gamitin ang open. Para sa background music, maglagay ng sarili mong licensed track at music field. Pakinggan kung malinaw pa ang boses. Para sa highlight, zoom, transitions at sfx, tingnan ang mga opsyon sa v0.2 sa FORMAT.md.

## 11 · Export at quality check

```
node sel.mjs render unang-prompt
```

Kopyahin ang totoong path ng MP4 mula sa Export line. Sa sumusunod na command, palitan ang VIDEO.mp4 ng filename na iyon.

```
node sel.mjs verify "projects/unang-prompt/VIDEO.mp4"
```

Tingnan ang simula, bawat paglipat ng scene at huling salita. Dapat 1920 × 1080, may audio at walang putol na caption. Tingnan sa close-up kung doble ang mata o bibig. Itama ang config at mag-render ulit. Bawat export ay may bagong filename. Naka-burn in na ang captions. May hiwalay ding SRT para sa editing.

## 12 · Ihanda ang post

Pumili ng frame na malinaw ang pose at paksa. Halimbawa ng thumbnail text ang “Mas malinaw na prompt”. Sa description, ilagay ang isang natutuhan, ang halimbawang prompt at anumang kailangang credits. Puwedeng pinned comment ang “Follow para sa susunod na AI tutorial sa Tagalog.” I-review ang final MP4 bago mag-upload.

## Kapag may problema

Kapag sinabi ng terminal na existing na ang project, gamitin ang render sa halip na new o demo. Kung walang boses, tiyaking tama ang file at walang mahabang katahimikan. Kung puti ang palibot ng mascot, kumuha ng tunay na transparent PNG. Kung may duplicate na mata, blank face ang gamitin sa simple mode. Kung hindi ito ang gusto mong style, gamitin ang layered mode. Kung napuputol ang text, hatiin ang eksena at itama ang oras.
