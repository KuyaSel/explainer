# Lesson format

Ang lahat ng media path ay relative sa project folder. UTF-8 ang lesson.json. Panatilihing maikli ang text para kasya sa landscape.

## Isang recording

```json
{
  "brand": "MY TECH LAB",
  "accent": "#ff954e",
  "font": "Arial",
  "audio": "voice.mp3",
  "mascot": "mascot.json",
  "scenes": [
    {
      "at": 0,
      "title": "Ano ang prompt?",
      "caption": "Ang prompt ang utos na ibinibigay mo sa AI.",
      "demo": "Sumulat ng caption.",
      "expression": "thinking",
      "cues": [[0.12, 0.20, "open"], [0.20, 0.28, "closed"]]
    },
    {
      "at": 3.4,
      "title": "Linawin ang utos",
      "caption": "Idagdag ang paksa at kung para kanino ito.",
      "demo": "Sumulat ng caption tungkol sa coding para sa baguhan.",
      "expression": "happy"
    }
  ]
}
```

Dapat mas mahaba sa 3.4 seconds ang sample recording. Palitan ang times ayon sa aktuwal na boses. Mula 0, pataas ang at sa seconds. Hanggang dulo ng recording ang huling caption. Ang cues ay [start, end, mouth] sa absolute seconds sa loob ng scene. Kapag walang cue, susukat ng lakas ng boses kada frame. Ang rest ay para sa tahimik na bahagi.

## Mga option

- Para sa hiwalay na clip bawat scene, alisin ang top-level audio at ilagay ang audio sa bawat scene. Awtomatiko ang oras. Alisin ang mascot para gamitin ang robot.
- Isama ang fontFile na pangalan ng local TTF kung kailangan, halimbawa Poppins-Bold.ttf. Ang music ay optional audio filename, naka-loop at kusang humihina habang may nagsasalita. Pakinggan muna bago ilabas.
- Sa halip na demo, puwedeng gumamit ng image na PNG, JPEG o WebP. Itakda ang full sa true para sa full-screen demonstration. Ang title at caption ay kailangan pa rin.
- Para sa simple mode, gamitin ang mascot.json mula sa Studio. Ang pose ay pareho sa lahat ng scene. Ang height ay bahagi ng 1080, default 0.60, at may lapad na limit na 630 pixels.
- Hanggang 150 scenes at 10 minuto bawat project. Reserved outputs ang preview.html at _preview.wav.

## Advanced na layered mascot

Alisin ang mascot key. Idagdag ang tatlong sumusunod na field sa lesson.json kasama ng brand, audio at scenes. Halimbawa lang ang coordinates.

```json
{
  "poses": {
    "wave": {
      "file": "wave.png",
      "eyes": [400, 136, 168, 81],
      "mouth": [430, 229, 111, 68]
    }
  },
  "eyes": {
    "blink": "eyes/blink.png",
    "half": "eyes/half.png",
    "happy": "eyes/happy.png"
  },
  "mouths": {
    "small": "mouths/small.png",
    "open": "mouths/open.png",
    "wide": "mouths/wide.png",
    "round": "mouths/round.png",
    "closed": "mouths/closed.png"
  }
}
```

Piliin sa bawat scene ang pose na wave at expression na neutral o happy. Bawat rectangle ay [left, top, width, height] sa pixels ng original PNG. Sukatin muna ang laki at lokasyon ng dalawang mata at ang bibig. Isama ang gilid na kailangan para matakpan ang dating features. Ang neutral at rest ay ang base pose mismo. Idagdag ang fv, l, s at oo sa mouths kung gagamitin sa cues. Sa blink, pansamantalang papalitan ang buong eye patch. Para sa bagong pose, sukatin ulit ang coordinates.

Puwede ring gumamit ng maraming simpleng pose. Kopyahin ang object mula sa bawat Studio JSON sa poses sa ilalim ng sariling key at panatilihin ang style na simple. Alisin ang top-level mascot. Hindi kailangan ang eye at mouth image files kung simple lahat.

## Mga opsyon sa v0.2

Sa lesson root, gamitin ang "highlight": true para ipakita ang caption nang anim na salita bawat grupo. Pantay ang hati ng oras kapag walang wordTimes. Ang "sfx": true ay nagdaragdag ng maiikling tunog sa mga paglipat. Sa isang scene, gamitin ang "sound": false para patahimikin ang effect.

Halimbawa ng mga field na puwedeng isama sa isang scene na may screenshot. Palitan ang filename at oras ayon sa aktuwal na recording.

```json
{
  "at": 0,
  "title": "Unang hakbang",
  "caption": "Piliin ang demo.",
  "wordTimes": [0, 0.52, 0.81],
  "phones": [[0, 0.08, "p"], [0.08, 0.18, "i"]],
  "theme": "light",
  "transition": "push",
  "image": "lesson.png",
  "zoom": 1.5,
  "focus": [0.65, 0.3]
}
```

Ang wordTimes ay simula ng bawat salita sa segundo mula sa simula ng scene. Ang phones ay mga interval mula rin sa simula ng scene. Sa halimbawa, unang dalawang tunog lang ang nilagyan ng timing. Punan ang buong scene para sa tuloy-tuloy na articulation. Gamitin ang sil para sa pahinga. Walang awtomatikong pagkuha ng salita o phoneme mula sa MP3.

Sa transition, pumili ng slide, push, rise o cut. Ang focus ay posisyon mula 0 hanggang 1 sa lapad at taas ng larawan, mula sa kaliwang itaas. Ang zoom ay 1 hanggang 3.
