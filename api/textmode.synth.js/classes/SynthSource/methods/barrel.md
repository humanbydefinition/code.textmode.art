---
layout: doc
editLink: false
title: barrel
description: Barrel distortion (bulge outward).
category: Methods
api: true
owner: SynthSource
kind: Method
ecosystem: textmode.js
lastModified: 2026-11-28
---

[textmode.synth.js](../../../index.md) / [SynthSource](../../SynthSource.md) / barrel

# Method: barrel()

```ts
barrel(
   amount?, 
   centerX?, 
   centerY?
): this;
```

Barrel distortion (bulge outward).

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `amount?` | [`SynthParameterValue`](../../../type-aliases/SynthParameterValue.md) | Distortion amount (default: 0.5) |
| `centerX?` | [`SynthParameterValue`](../../../type-aliases/SynthParameterValue.md) | Center X (default: 0.5) |
| `centerY?` | [`SynthParameterValue`](../../../type-aliases/SynthParameterValue.md) | Center Y (default: 0.5) |

## Returns

`this`

## Example

<TextmodeApiSandbox profile="textmode.synth.js" language="javascript" title="barrel" encoded-code="Y29uc3QgdCA9IHRleHRtb2RlLmNyZWF0ZSh7Cgl3aWR0aDogd2luZG93LmlubmVyV2lkdGgsCgloZWlnaHQ6IHdpbmRvdy5pbm5lckhlaWdodCwKCWZvbnRTaXplOiB3aW5kb3cuaW5uZXJXaWR0aCA8IDcwMCA_IDggOiAxNiwKCXBsdWdpbnM6IFtTeW50aFBsdWdpbl0sCn0pOwoKY29uc3QgbGFiZWxMYXllciA9IHQubGF5ZXJzLmFkZCh7IGZvbnRTaXplOiB3aW5kb3cuaW5uZXJXaWR0aCA8IDcwMCA_IDggOiAxNiB9KTsKCmNvbnN0IGJ1bGdlID0gWzAuMCwgMi44XS5mYXN0KDAuNDUpLmVhc2UoJ2Vhc2VJbk91dFF1YWQnKTsKCi8vIFNvbGlkIENSVCBtb3NhaWMgdGlsZXMgYm93IG91dHdhcmQgaW50byBhIGNvbnZleCBzY3JlZW4gYnVsZ2UuCmNvbnN0IG1vc2FpYyA9IHNoYXBlKDQsIDAuNzgsIDAuMDQpLnJlcGVhdCg4LCA1KS5iYXJyZWwoYnVsZ2UsIDAuNSwgMC41KTsKCmNvbnN0IGdseXBocyA9IG1vc2FpYy5jbG9uZSgpOwoKdC5zeW50aChtb3NhaWMuY29sb3IoMC4zNSwgMS4wLCAwLjQ4KS5jaGFyKGdseXBocykuY2hhck1hcCgnIC46LT0rKiMlQCcpLmNlbGxDb2xvcigwLjAxLCAwLjA2LCAwLjAyKSk7CgpsYWJlbExheWVyLmRyYXcoKCkgPT4gewoJY29uc3QgeyBjb2xzLCByb3dzIH0gPSBsYWJlbExheWVyLmdyaWQ7Cgljb25zdCBsZWZ0ID0gLU1hdGguZmxvb3IoKGNvbHMgLSAxKSAvIDIpOwoJY29uc3QgdG9wID0gLU1hdGguZmxvb3Iocm93cyAvIDIpOwoJY29uc3Qgd2lkdGggPSAzODsKCWNvbnN0IGhlaWdodCA9IDk7Cgl0LmNsZWFyKCk7Cgl0LmNlbGxDb2xvcig2LCAxMCwgMjIpOwoJdC5wdXNoKCk7Cgl0LnRyYW5zbGF0ZShsZWZ0ICsgMiArICh3aWR0aCAtIDEpIC8gMiwgdG9wICsgMiArIChoZWlnaHQgLSAxKSAvIDIpOwoJdC5yZWN0KHdpZHRoLCBoZWlnaHQpOwoJdC5wb3AoKTsKCXQucHJpbnRBbGlnbignbGVmdCcsICd0b3AnKTsKCXQuY2hhckNvbG9yKDEyMCwgMjQwLCAxODApOwoJdC5wcmludCgnU1lOVEhTT1VSQ0UuQkFSUkVMJywgbGVmdCArIDMsIHRvcCArIDMpOwoJdC5jaGFyQ29sb3IoNzAsIDEwMCwgMTQwKTsKCXQucHJpbnQoJy0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLScsIGxlZnQgKyAzLCB0b3AgKyA0KTsKCXQuY2hhckNvbG9yKDE0MCwgMjEwLCAyNTUpOwoJdC5wcmludCgnQ09OQ0VQVDogT1VUV0FSRCBCQVJSRUwgTEVOUycsIGxlZnQgKyAzLCB0b3AgKyA1KTsKCXQuY2hhckNvbG9yKDE0MCwgMTYwLCAxOTApOwoJdC5wcmludCgnQmVuZHMgc3RyYWlnaHQgcm93cyBvdXR3YXJkLicsIGxlZnQgKyAzLCB0b3AgKyA2KTsKCXQucHJpbnQoJ0NlbnRlciB0aWxlcyBzd2VsbCBsaWtlIGEgQ1JUIHR1YmUuJywgbGVmdCArIDMsIHRvcCArIDcpOwoJdC5jaGFyQ29sb3IoNzAsIDEwMCwgMTQwKTsKCXQucHJpbnQoJy0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLScsIGxlZnQgKyAzLCB0b3AgKyA4KTsKCXQuY2hhckNvbG9yKDE0MCwgMjU1LCAyMDApOwoJdC5wcmludCgnQW1vdW50OiAwLjAuLjIuOCB8IENlbnRlcjogMC41LCAwLjUnLCBsZWZ0ICsgMywgdG9wICsgOSk7Cn0pOwoKdC53aW5kb3dSZXNpemVkKCgpID0-IHsKCXQucmVzaXplQ2FudmFzKHdpbmRvdy5pbm5lcldpZHRoLCB3aW5kb3cuaW5uZXJIZWlnaHQpOwoJY29uc3Qgc2l6ZSA9IHdpbmRvdy5pbm5lcldpZHRoIDwgNzAwID8gOCA6IDE2OwoJdC5mb250U2l6ZShzaXplKTsKCWZvciAoY29uc3QgbGF5ZXIgb2YgdC5sYXllcnMuYWxsKSBsYXllci5mb250U2l6ZShzaXplKTsKfSk7" />

