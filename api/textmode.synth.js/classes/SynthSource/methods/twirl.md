---
layout: doc
editLink: false
title: twirl
description: Twirl distortion with radial falloff.
category: Methods
api: true
owner: SynthSource
kind: Method
ecosystem: textmode.js
lastModified: 2026-11-28
---

[textmode.synth.js](../../../index.md) / [SynthSource](../../SynthSource.md) / twirl

# Method: twirl()

```ts
twirl(
   amount?, 
   radius?, 
   centerX?, 
   centerY?
): this;
```

Twirl distortion with radial falloff.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `amount?` | [`SynthParameterValue`](../../../type-aliases/SynthParameterValue.md) | Twirl strength (default: 2.0) |
| `radius?` | [`SynthParameterValue`](../../../type-aliases/SynthParameterValue.md) | Effect radius (default: 0.5) |
| `centerX?` | [`SynthParameterValue`](../../../type-aliases/SynthParameterValue.md) | Center X (default: 0.5) |
| `centerY?` | [`SynthParameterValue`](../../../type-aliases/SynthParameterValue.md) | Center Y (default: 0.5) |

## Returns

`this`

## Example

<TextmodeApiSandbox profile="textmode.synth.js" language="javascript" title="twirl" encoded-code="Y29uc3QgdCA9IHRleHRtb2RlLmNyZWF0ZSh7Cgl3aWR0aDogd2luZG93LmlubmVyV2lkdGgsCgloZWlnaHQ6IHdpbmRvdy5pbm5lckhlaWdodCwKCWZvbnRTaXplOiB3aW5kb3cuaW5uZXJXaWR0aCA8IDcwMCA_IDggOiAxNiwKCXBsdWdpbnM6IFtTeW50aFBsdWdpbl0sCn0pOwoKY29uc3QgbGFiZWxMYXllciA9IHQubGF5ZXJzLmFkZCh7IGZvbnRTaXplOiB3aW5kb3cuaW5uZXJXaWR0aCA8IDcwMCA_IDggOiAxNiB9KTsKCmNvbnN0IGFtb3VudCA9IFstNC41LCA0LjVdLmZhc3QoMC40KS5lYXNlKCdlYXNlSW5PdXRDdWJpYycpOwoKLy8gQnVpbGQgYSBjcmlzcCBjcm9zc2hhdGNoIHNvIHRoZSBib3VuZGVkIHR3aXN0IHJhZGl1cyBzdGFuZHMgb3V0IGNsZWFybHkuCmNvbnN0IGdyaWQgPSBvc2MoMzgsIDAsIDApCgkudGhyZXNoKDAuODYsIDAuMDQpCgkubGlnaHRlbigKCQlvc2MoMzgsIDAsIDApCgkJCS5yb3RhdGUoTWF0aC5QSSAvIDIpCgkJCS50aHJlc2goMC44NiwgMC4wNCkKCSkKCS50d2lybChhbW91bnQsIDAuMzYsIDAuNSwgMC41KTsKCmNvbnN0IGdseXBocyA9IGdyaWQuY2xvbmUoKTsKCnQuc3ludGgoZ3JpZC5jb2xvcigwLjI1LCAwLjk4LCAwLjgyKS5jaGFyKGdseXBocykuY2hhck1hcCgnIC46LT0rKiMlQCcpLmNlbGxDb2xvcigwLjAyLCAwLjA1LCAwLjA4KSk7CgpsYWJlbExheWVyLmRyYXcoKCkgPT4gewoJY29uc3QgeyBjb2xzLCByb3dzIH0gPSBsYWJlbExheWVyLmdyaWQ7Cgljb25zdCBsZWZ0ID0gLU1hdGguZmxvb3IoKGNvbHMgLSAxKSAvIDIpOwoJY29uc3QgdG9wID0gLU1hdGguZmxvb3Iocm93cyAvIDIpOwoJY29uc3Qgd2lkdGggPSAzODsKCWNvbnN0IGhlaWdodCA9IDk7Cgl0LmNsZWFyKCk7Cgl0LmNlbGxDb2xvcig2LCAxMCwgMjIpOwoJdC5wdXNoKCk7Cgl0LnRyYW5zbGF0ZShsZWZ0ICsgMiArICh3aWR0aCAtIDEpIC8gMiwgdG9wICsgMiArIChoZWlnaHQgLSAxKSAvIDIpOwoJdC5yZWN0KHdpZHRoLCBoZWlnaHQpOwoJdC5wb3AoKTsKCXQucHJpbnRBbGlnbignbGVmdCcsICd0b3AnKTsKCXQuY2hhckNvbG9yKDEyMCwgMjQwLCAxODApOwoJdC5wcmludCgnU1lOVEhTT1VSQ0UuVFdJUkwnLCBsZWZ0ICsgMywgdG9wICsgMyk7Cgl0LmNoYXJDb2xvcig3MCwgMTAwLCAxNDApOwoJdC5wcmludCgnLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tJywgbGVmdCArIDMsIHRvcCArIDQpOwoJdC5jaGFyQ29sb3IoMTQwLCAyMTAsIDI1NSk7Cgl0LnByaW50KCdDT05DRVBUOiBCT1VOREVEIENPUkUgVk9SVEVYJywgbGVmdCArIDMsIHRvcCArIDUpOwoJdC5jaGFyQ29sb3IoMTQwLCAxNjAsIDE5MCk7Cgl0LnByaW50KCdUd2lzdHMgY29vcmRpbmF0ZXMgaW5zaWRlIGEgcmFkaXVzLicsIGxlZnQgKyAzLCB0b3AgKyA2KTsKCXQucHJpbnQoJ0dyaWQgb3V0c2lkZSByYWRpdXMgc3RheXMgc3RyYWlnaHQuJywgbGVmdCArIDMsIHRvcCArIDcpOwoJdC5jaGFyQ29sb3IoNzAsIDEwMCwgMTQwKTsKCXQucHJpbnQoJy0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLScsIGxlZnQgKyAzLCB0b3AgKyA4KTsKCXQuY2hhckNvbG9yKDE0MCwgMjU1LCAyMDApOwoJdC5wcmludCgnQW1vdW50OiAtNC41Li40LjUgfCBSYWRpdXM6IDAuMzYnLCBsZWZ0ICsgMywgdG9wICsgOSk7Cn0pOwoKdC53aW5kb3dSZXNpemVkKCgpID0-IHsKCXQucmVzaXplQ2FudmFzKHdpbmRvdy5pbm5lcldpZHRoLCB3aW5kb3cuaW5uZXJIZWlnaHQpOwoJY29uc3Qgc2l6ZSA9IHdpbmRvdy5pbm5lcldpZHRoIDwgNzAwID8gOCA6IDE2OwoJdC5mb250U2l6ZShzaXplKTsKCWZvciAoY29uc3QgbGF5ZXIgb2YgdC5sYXllcnMuYWxsKSBsYXllci5mb250U2l6ZShzaXplKTsKfSk7" />

