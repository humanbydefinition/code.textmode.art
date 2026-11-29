---
layout: doc
editLink: false
title: modulateRepeat
description: Modulate repeat pattern with another source.
category: Methods
api: true
owner: SynthSource
kind: Method
ecosystem: textmode.js
lastModified: 2026-11-28
---

[textmode.synth.js](../../../index.md) / [SynthSource](../../SynthSource.md) / modulateRepeat

# Method: modulateRepeat()

```ts
modulateRepeat(
   source, 
   repeatX?, 
   repeatY?, 
   offsetX?, 
   offsetY?
): this;
```

Modulate repeat pattern with another source.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `source` | [`SynthParameterValue`](../../../type-aliases/SynthParameterValue.md) | Modulation source |
| `repeatX?` | [`SynthParameterValue`](../../../type-aliases/SynthParameterValue.md) | X repetitions (default: 3.0) |
| `repeatY?` | [`SynthParameterValue`](../../../type-aliases/SynthParameterValue.md) | Y repetitions (default: 3.0) |
| `offsetX?` | [`SynthParameterValue`](../../../type-aliases/SynthParameterValue.md) | X offset (default: 0.5) |
| `offsetY?` | [`SynthParameterValue`](../../../type-aliases/SynthParameterValue.md) | Y offset (default: 0.5) |

## Returns

`this`

## Example

<TextmodeApiSandbox profile="textmode.synth.js" language="javascript" title="modulateRepeat" encoded-code="Y29uc3QgdCA9IHRleHRtb2RlLmNyZWF0ZSh7Cgl3aWR0aDogd2luZG93LmlubmVyV2lkdGgsCgloZWlnaHQ6IHdpbmRvdy5pbm5lckhlaWdodCwKCWZvbnRTaXplOiB3aW5kb3cuaW5uZXJXaWR0aCA8IDcwMCA_IDggOiAxNiwKCXBsdWdpbnM6IFtTeW50aFBsdWdpbl0sCn0pOwoKY29uc3QgbGFiZWxMYXllciA9IHQubGF5ZXJzLmFkZCh7IGZvbnRTaXplOiB3aW5kb3cuaW5uZXJXaWR0aCA8IDcwMCA_IDggOiAxNiB9KTsKY29uc3QgcmVwU3RlcHMgPSBbCglbMiwgMl0sCglbMywgMl0sCglbNCwgM10sCglbMywgM10sCl07Cgpjb25zdCBtb2QgPSBwbGFzbWEoMi4yLCAwLjQ1LCAwLjMsIDEuMik7CmNvbnN0IG91dCA9IHNoYXBlKDYsIDAuMzYsIDAuMDYpCgkuY29sb3IoMC4zLCAwLjgyLCAxLjApCgkuYWRkKHNoYXBlKDMsIDAuMTgsIDAuMDQpLmNvbG9yKDAuNywgMC4zMiwgMC41MikpCgkubW9kdWxhdGVSZXBlYXQobW9kLCByZXBTdGVwcy5tYXAoKFt4XSkgPT4geCkuZmFzdCgwLjcpLCByZXBTdGVwcy5tYXAoKFssIHldKSA9PiB5KS5mYXN0KDAuNyksIDAuMjgsIDAuMjQpOwpjb25zdCBnbHlwaHMgPSBvdXQuY2xvbmUoKTsKCnQuc3ludGgob3V0LmNoYXIoZ2x5cGhzKS5jaGFyTWFwKCcgLjotPSsqIyVAJykuY2VsbENvbG9yKDAuMDIsIDAuMDQsIDAuMDkpKTsKCmxhYmVsTGF5ZXIuZHJhdygoKSA9PiB7Cgl0LmNsZWFyKCk7Cgljb25zdCB7IGNvbHMsIHJvd3MgfSA9IGxhYmVsTGF5ZXIuZ3JpZDsKCWNvbnN0IFtsZWZ0LCB0b3BdID0gWy1NYXRoLmZsb29yKChjb2xzIC0gMSkgLyAyKSwgLU1hdGguZmxvb3Iocm93cyAvIDIpXTsKCWNvbnN0IFtyeCwgcnldID0gcmVwU3RlcHNbTWF0aC5mbG9vcih0LnNlY3MgKiAwLjcpICUgcmVwU3RlcHMubGVuZ3RoXTsKCWNvbnN0IHN0YXR1cyA9IGBSZXBlYXQ6ICR7cnh9eCR7cnl9IHwgT2Zmc2V0OiAwLjI4LCAwLjI0YDsKCWNvbnN0IHdpZHRoID0gMzYgKyAyOwoKCXQuY2VsbENvbG9yKDYsIDEwLCAyMik7Cgl0LnB1c2goKTsKCXQudHJhbnNsYXRlKGxlZnQgKyAod2lkdGggKyAzKSAvIDIsIHRvcCArICg3ICsgNSkgLyAyKTsKCXQucmVjdCh3aWR0aCwgNyArIDIpOwoJdC5wb3AoKTsKCgl0LnByaW50QWxpZ24oJ2xlZnQnLCAndG9wJyk7Cgl0LmNoYXJDb2xvcigxMjAsIDI0MCwgMTgwKTsKCXQucHJpbnQoJ1NZTlRIU09VUkNFLk1PRFVMQVRFUkVQRUFUJywgbGVmdCArIDMsIHRvcCArIDMpOwoJdC5jaGFyQ29sb3IoNzAsIDEwMCwgMTQwKTsKCXQucHJpbnQoJy0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLScsIGxlZnQgKyAzLCB0b3AgKyA0KTsKCXQuY2hhckNvbG9yKDE0MCwgMjEwLCAyNTUpOwoJdC5wcmludCgnQ09OQ0VQVDogMkQgTU9EVUxBVEVEIFRJTElORycsIGxlZnQgKyAzLCB0b3AgKyA1KTsKCXQuY2hhckNvbG9yKDE0MCwgMTYwLCAxOTApOwoJdC5wcmludCgnVGlsZXMgc291cmNlIG9uIFggYW5kIFkgd2l0aCB3YXJwLicsIGxlZnQgKyAzLCB0b3AgKyA2KTsKCXQucHJpbnQoJ1IgYW5kIEcgY2hhbm5lbHMgc2hpZnQgdGlsZSBvZmZzZXRzLicsIGxlZnQgKyAzLCB0b3AgKyA3KTsKCXQuY2hhckNvbG9yKDcwLCAxMDAsIDE0MCk7Cgl0LnByaW50KCctLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0nLCBsZWZ0ICsgMywgdG9wICsgOCk7Cgl0LmNoYXJDb2xvcigxNDAsIDI1NSwgMjAwKTsKCXQucHJpbnQoc3RhdHVzLCBsZWZ0ICsgMywgdG9wICsgOSk7Cn0pOwoKdC53aW5kb3dSZXNpemVkKCgpID0-IHsKCXQucmVzaXplQ2FudmFzKHdpbmRvdy5pbm5lcldpZHRoLCB3aW5kb3cuaW5uZXJIZWlnaHQpOwoJY29uc3Qgc2l6ZSA9IHdpbmRvdy5pbm5lcldpZHRoIDwgNzAwID8gOCA6IDE2OwoJdC5mb250U2l6ZShzaXplKTsKCWZvciAoY29uc3QgbGF5ZXIgb2YgdC5sYXllcnMuYWxsKSBsYXllci5mb250U2l6ZShzaXplKTsKfSk7" />

