---
layout: doc
editLink: false
title: plasma
description: Generate plasma-like sine field patterns.
category: Methods
api: true
owner: SynthSource
kind: Method
ecosystem: textmode.js
lastModified: 2026-11-28
---

[textmode.synth.js](../../../index.md) / [SynthSource](../../SynthSource.md) / plasma

# Method: plasma()

```ts
plasma(
   scale?, 
   speed?, 
   phase?, 
   contrast?
): this;
```

Generate plasma-like sine field patterns.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `scale?` | [`SynthParameterValue`](../../../type-aliases/SynthParameterValue.md) | Spatial scale of the plasma (default: 10.0) |
| `speed?` | [`SynthParameterValue`](../../../type-aliases/SynthParameterValue.md) | Animation speed (default: 0.5) |
| `phase?` | [`SynthParameterValue`](../../../type-aliases/SynthParameterValue.md) | Phase offset (default: 0.0) |
| `contrast?` | [`SynthParameterValue`](../../../type-aliases/SynthParameterValue.md) | Contrast adjustment (default: 1.0) |

## Returns

`this`

## Example

<TextmodeApiSandbox profile="textmode.synth.js" language="javascript" title="plasma" encoded-code="Y29uc3QgdCA9IHRleHRtb2RlLmNyZWF0ZSh7Cgl3aWR0aDogd2luZG93LmlubmVyV2lkdGgsCgloZWlnaHQ6IHdpbmRvdy5pbm5lckhlaWdodCwKCWZvbnRTaXplOiB3aW5kb3cuaW5uZXJXaWR0aCA8IDcwMCA_IDggOiAxNiwKCXBsdWdpbnM6IFtTeW50aFBsdWdpbl0sCn0pOwoKY29uc3QgbGFiZWxMYXllciA9IHQubGF5ZXJzLmFkZCh7IGZvbnRTaXplOiB3aW5kb3cuaW5uZXJXaWR0aCA8IDcwMCA_IDggOiAxNiB9KTsKY29uc3QgY29udHJhc3RBdCA9IChzZWNzKSA9PiAxLjEgKyBNYXRoLnNpbihzZWNzICogMC45KSAqIDAuMzU7CgpsYWJlbExheWVyLmRyYXcoKCkgPT4gewoJY29uc3QgeyBjb2xzLCByb3dzIH0gPSBsYWJlbExheWVyLmdyaWQ7Cgljb25zdCBsZWZ0ID0gLU1hdGguZmxvb3IoKGNvbHMgLSAxKSAvIDIpOwoJY29uc3QgdG9wID0gLU1hdGguZmxvb3Iocm93cyAvIDIpOwoJY29uc3Qgcm93Q291bnQgPSA3OwoJY29uc3Qgd2lkdGggPSAzODsKCWNvbnN0IGNvbnRyYXN0ID0gY29udHJhc3RBdCh0LnNlY3MpLnRvRml4ZWQoMik7Cgl0LmNsZWFyKCk7Cgl0LmNlbGxDb2xvcig2LCAxMCwgMjIpOwoJdC5wdXNoKCk7Cgl0LnRyYW5zbGF0ZShsZWZ0ICsgKHdpZHRoICsgMykgLyAyLCB0b3AgKyAocm93Q291bnQgKyA1KSAvIDIpOwoJdC5yZWN0KHdpZHRoLCByb3dDb3VudCArIDIpOwoJdC5wb3AoKTsKCXQucHJpbnRBbGlnbignbGVmdCcsICd0b3AnKTsKCXQuY2hhckNvbG9yKDEyMCwgMjQwLCAxODApOwoJdC5wcmludCgnU1lOVEhTT1VSQ0UuUExBU01BJywgbGVmdCArIDMsIHRvcCArIDMpOwoJdC5jaGFyQ29sb3IoNzAsIDEwMCwgMTQwKTsKCXQucHJpbnQoJy0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLScsIGxlZnQgKyAzLCB0b3AgKyA0KTsKCXQuY2hhckNvbG9yKDE0MCwgMjEwLCAyNTUpOwoJdC5wcmludCgnQ09OQ0VQVDogTVVMVEktU0lORSBJTlRFUkZFUkVOQ0UnLCBsZWZ0ICsgMywgdG9wICsgNSk7Cgl0LmNoYXJDb2xvcigxNDAsIDE2MCwgMTkwKTsKCXQucHJpbnQoJ1N1bXMgWCwgWSwgYW5kIGRpYWdvbmFsIHdhdmVzLicsIGxlZnQgKyAzLCB0b3AgKyA2KTsKCXQucHJpbnQoJ2NvbnRyYXN0IHNoYXJwZW5zIHBlYWtzIGFuZCB2YWxsZXlzLicsIGxlZnQgKyAzLCB0b3AgKyA3KTsKCXQuY2hhckNvbG9yKDcwLCAxMDAsIDE0MCk7Cgl0LnByaW50KCctLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0nLCBsZWZ0ICsgMywgdG9wICsgOCk7Cgl0LmNoYXJDb2xvcigxNDAsIDI1NSwgMjAwKTsKCXQucHJpbnQoYFNDQUxFIDggfCBTUEQgMC42NSB8IENPTlRSQVNUICR7Y29udHJhc3R9YCwgbGVmdCArIDMsIHRvcCArIDkpOwp9KTsKCi8vIFRocmVlIGludGVyZmVyaW5nIHNpbmUgd2F2ZXMgdGludGVkIG1hZ2VudGEtZ29sZDsgb3NjaWxsYXRpbmcgY29udHJhc3Qgc2hhcnBlbnMgdGhlIGxvYmVzLgpjb25zdCB3YXZlcyA9IHBsYXNtYSg4LCAwLjY1LCAwLCAoY3R4KSA9PiBjb250cmFzdEF0KGN0eC50aW1lKSk7CmNvbnN0IGdseXBocyA9IHdhdmVzLmNsb25lKCk7Cgp0LnN5bnRoKAoJd2F2ZXMKCQkuY29sb3IoMS4wLCAwLjM4LCAwLjgyKQoJCS5odWUoKGN0eCkgPT4gTWF0aC5zaW4oY3R4LnRpbWUgKiAwLjM1KSAqIDAuMTQpCgkJLmNoYXIoZ2x5cGhzKQoJCS5jZWxsQ29sb3IoMC4wNCwgMC4wMSwgMC4wNikKCQkuY2hhck1hcCgnIC46LT0rKiMlQCcpCik7Cgp0LndpbmRvd1Jlc2l6ZWQoKCkgPT4gewoJdC5yZXNpemVDYW52YXMod2luZG93LmlubmVyV2lkdGgsIHdpbmRvdy5pbm5lckhlaWdodCk7Cgljb25zdCBzaXplID0gd2luZG93LmlubmVyV2lkdGggPCA3MDAgPyA4IDogMTY7Cgl0LmZvbnRTaXplKHNpemUpOwoJZm9yIChjb25zdCBsYXllciBvZiB0LmxheWVycy5hbGwpIGxheWVyLmZvbnRTaXplKHNpemUpOwp9KTs" />

