---
layout: doc
editLink: false
title: shear
description: Shear coordinates along X and Y axes.
category: Methods
api: true
owner: SynthSource
kind: Method
ecosystem: textmode.js
lastModified: 2026-11-28
---

[textmode.synth.js](../../../index.md) / [SynthSource](../../SynthSource.md) / shear

# Method: shear()

```ts
shear(
   x?, 
   y?, 
   centerX?, 
   centerY?
): this;
```

Shear coordinates along X and Y axes.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `x?` | [`SynthParameterValue`](../../../type-aliases/SynthParameterValue.md) | X shear amount (default: 0.0) |
| `y?` | [`SynthParameterValue`](../../../type-aliases/SynthParameterValue.md) | Y shear amount (default: 0.0) |
| `centerX?` | [`SynthParameterValue`](../../../type-aliases/SynthParameterValue.md) | Center X (default: 0.5) |
| `centerY?` | [`SynthParameterValue`](../../../type-aliases/SynthParameterValue.md) | Center Y (default: 0.5) |

## Returns

`this`

## Example

<TextmodeApiSandbox profile="textmode.synth.js" language="javascript" title="shear" encoded-code="Y29uc3QgdCA9IHRleHRtb2RlLmNyZWF0ZSh7Cgl3aWR0aDogd2luZG93LmlubmVyV2lkdGgsCgloZWlnaHQ6IHdpbmRvdy5pbm5lckhlaWdodCwKCWZvbnRTaXplOiB3aW5kb3cuaW5uZXJXaWR0aCA8IDcwMCA_IDggOiAxNiwKCXBsdWdpbnM6IFtTeW50aFBsdWdpbl0sCn0pOwoKY29uc3QgbGFiZWxMYXllciA9IHQubGF5ZXJzLmFkZCh7IGZvbnRTaXplOiB3aW5kb3cuaW5uZXJXaWR0aCA8IDcwMCA_IDggOiAxNiB9KTsKCmNvbnN0IHNoZWFyWCA9IFstMC41LCAwLjVdLmZhc3QoMC40KS5lYXNlKCdzaW4nKTsKY29uc3Qgc2hlYXJZID0gWy0wLjQ1LCAwLjQ1XS5mYXN0KDAuNCkuZWFzZSgnc2luJykub2Zmc2V0KDAuNSk7CgovLyBIb2xsb3cgc3F1YXJlIGZyYW1lcyBrZWVwIHBhcmFsbGVsIGVkZ2VzIHN0cmFpZ2h0IHdoaWxlIGxlYW5pbmcgaW50byBwYXJhbGxlbG9ncmFtcy4KY29uc3QgdGlsZXMgPSBzaGFwZSg0LCAwLjgyLCAwLjA0KQoJLmRpZmYoc2hhcGUoNCwgMC40MiwgMC4wNCkpCgkucmVwZWF0KDcsIDUpCgkuc2hlYXIoc2hlYXJYLCBzaGVhclksIDAuNSwgMC41KTsKCmNvbnN0IGdseXBocyA9IHRpbGVzLmNsb25lKCk7Cgp0LnN5bnRoKHRpbGVzLmNvbG9yKDAuMzgsIDAuNzgsIDEuMCkuY2hhcihnbHlwaHMpLmNoYXJNYXAoJyAuOi09KyojJUAnKS5jZWxsQ29sb3IoMC4wMiwgMC4wNCwgMC4xKSk7CgpsYWJlbExheWVyLmRyYXcoKCkgPT4gewoJY29uc3QgeyBjb2xzLCByb3dzIH0gPSBsYWJlbExheWVyLmdyaWQ7Cgljb25zdCBsZWZ0ID0gLU1hdGguZmxvb3IoKGNvbHMgLSAxKSAvIDIpOwoJY29uc3QgdG9wID0gLU1hdGguZmxvb3Iocm93cyAvIDIpOwoJY29uc3Qgd2lkdGggPSAzODsKCWNvbnN0IGhlaWdodCA9IDk7Cgl0LmNsZWFyKCk7Cgl0LmNlbGxDb2xvcig2LCAxMCwgMjIpOwoJdC5wdXNoKCk7Cgl0LnRyYW5zbGF0ZShsZWZ0ICsgMiArICh3aWR0aCAtIDEpIC8gMiwgdG9wICsgMiArIChoZWlnaHQgLSAxKSAvIDIpOwoJdC5yZWN0KHdpZHRoLCBoZWlnaHQpOwoJdC5wb3AoKTsKCXQucHJpbnRBbGlnbignbGVmdCcsICd0b3AnKTsKCXQuY2hhckNvbG9yKDEyMCwgMjQwLCAxODApOwoJdC5wcmludCgnU1lOVEhTT1VSQ0UuU0hFQVInLCBsZWZ0ICsgMywgdG9wICsgMyk7Cgl0LmNoYXJDb2xvcig3MCwgMTAwLCAxNDApOwoJdC5wcmludCgnLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tJywgbGVmdCArIDMsIHRvcCArIDQpOwoJdC5jaGFyQ29sb3IoMTQwLCAyMTAsIDI1NSk7Cgl0LnByaW50KCdDT05DRVBUOiBBRkZJTkUgQ09PUkRJTkFURSBTTEFOVCcsIGxlZnQgKyAzLCB0b3AgKyA1KTsKCXQuY2hhckNvbG9yKDE0MCwgMTYwLCAxOTApOwoJdC5wcmludCgnU2hpZnRzIGF4ZXMgcHJvcG9ydGlvbmFsbHkgdG8gc2xhbnQuJywgbGVmdCArIDMsIHRvcCArIDYpOwoJdC5wcmludCgnU3F1YXJlcyBza2V3IGludG8gcGFyYWxsZWxvZ3JhbXMuJywgbGVmdCArIDMsIHRvcCArIDcpOwoJdC5jaGFyQ29sb3IoNzAsIDEwMCwgMTQwKTsKCXQucHJpbnQoJy0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLScsIGxlZnQgKyAzLCB0b3AgKyA4KTsKCXQuY2hhckNvbG9yKDE0MCwgMjU1LCAyMDApOwoJdC5wcmludCgnU2hlYXIgWDogLTAuNS4uMC41IHwgWTogLTAuNDUuLjAuNDUnLCBsZWZ0ICsgMywgdG9wICsgOSk7Cn0pOwoKdC53aW5kb3dSZXNpemVkKCgpID0-IHsKCXQucmVzaXplQ2FudmFzKHdpbmRvdy5pbm5lcldpZHRoLCB3aW5kb3cuaW5uZXJIZWlnaHQpOwoJY29uc3Qgc2l6ZSA9IHdpbmRvdy5pbm5lcldpZHRoIDwgNzAwID8gOCA6IDE2OwoJdC5mb250U2l6ZShzaXplKTsKCWZvciAoY29uc3QgbGF5ZXIgb2YgdC5sYXllcnMuYWxsKSBsYXllci5mb250U2l6ZShzaXplKTsKfSk7" />

