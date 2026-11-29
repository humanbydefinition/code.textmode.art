---
layout: doc
editLink: false
title: moire
description: Generate moire interference patterns.
category: Methods
api: true
owner: SynthSource
kind: Method
ecosystem: textmode.js
lastModified: 2026-11-28
---

[textmode.synth.js](../../../index.md) / [SynthSource](../../SynthSource.md) / moire

# Method: moire()

```ts
moire(
   freqA?, 
   freqB?, 
   angleA?, 
   angleB?, 
   speed?, 
   phase?
): this;
```

Generate moire interference patterns.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `freqA?` | [`SynthParameterValue`](../../../type-aliases/SynthParameterValue.md) | Frequency of first grating (default: 20.0) |
| `freqB?` | [`SynthParameterValue`](../../../type-aliases/SynthParameterValue.md) | Frequency of second grating (default: 21.0) |
| `angleA?` | [`SynthParameterValue`](../../../type-aliases/SynthParameterValue.md) | Angle of first grating in radians (default: 0.0) |
| `angleB?` | [`SynthParameterValue`](../../../type-aliases/SynthParameterValue.md) | Angle of second grating in radians (default: 1.5708) |
| `speed?` | [`SynthParameterValue`](../../../type-aliases/SynthParameterValue.md) | Animation speed (default: 0.1) |
| `phase?` | [`SynthParameterValue`](../../../type-aliases/SynthParameterValue.md) | Phase offset (default: 0.0) |

## Returns

`this`

## Example

<TextmodeApiSandbox profile="textmode.synth.js" language="javascript" title="moire" encoded-code="Y29uc3QgdCA9IHRleHRtb2RlLmNyZWF0ZSh7Cgl3aWR0aDogd2luZG93LmlubmVyV2lkdGgsCgloZWlnaHQ6IHdpbmRvdy5pbm5lckhlaWdodCwKCWZvbnRTaXplOiB3aW5kb3cuaW5uZXJXaWR0aCA8IDcwMCA_IDggOiAxNiwKCXBsdWdpbnM6IFtTeW50aFBsdWdpbl0sCn0pOwoKY29uc3QgbGFiZWxMYXllciA9IHQubGF5ZXJzLmFkZCh7IGZvbnRTaXplOiB3aW5kb3cuaW5uZXJXaWR0aCA8IDcwMCA_IDggOiAxNiB9KTsKY29uc3QgYW5nbGVBdCA9IChzZWNzKSA9PiAwLjIxICsgTWF0aC5zaW4oc2VjcyAqIDAuNTUpICogMC4xMzsKCmxhYmVsTGF5ZXIuZHJhdygoKSA9PiB7Cgljb25zdCB7IGNvbHMsIHJvd3MgfSA9IGxhYmVsTGF5ZXIuZ3JpZDsKCWNvbnN0IGxlZnQgPSAtTWF0aC5mbG9vcigoY29scyAtIDEpIC8gMik7Cgljb25zdCB0b3AgPSAtTWF0aC5mbG9vcihyb3dzIC8gMik7Cgljb25zdCByb3dDb3VudCA9IDc7Cgljb25zdCB3aWR0aCA9IDM4OwoJY29uc3QgYW5nbGUgPSBhbmdsZUF0KHQuc2VjcykudG9GaXhlZCgyKTsKCXQuY2xlYXIoKTsKCXQuY2VsbENvbG9yKDYsIDEwLCAyMik7Cgl0LnB1c2goKTsKCXQudHJhbnNsYXRlKGxlZnQgKyAod2lkdGggKyAzKSAvIDIsIHRvcCArIChyb3dDb3VudCArIDUpIC8gMik7Cgl0LnJlY3Qod2lkdGgsIHJvd0NvdW50ICsgMik7Cgl0LnBvcCgpOwoJdC5wcmludEFsaWduKCdsZWZ0JywgJ3RvcCcpOwoJdC5jaGFyQ29sb3IoMTIwLCAyNDAsIDE4MCk7Cgl0LnByaW50KCdTWU5USFNPVVJDRS5NT0lSRScsIGxlZnQgKyAzLCB0b3AgKyAzKTsKCXQuY2hhckNvbG9yKDcwLCAxMDAsIDE0MCk7Cgl0LnByaW50KCctLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0nLCBsZWZ0ICsgMywgdG9wICsgNCk7Cgl0LmNoYXJDb2xvcigxNDAsIDIxMCwgMjU1KTsKCXQucHJpbnQoJ0NPTkNFUFQ6IE9QVElDQUwgQkVBVCBHUkFUSU5HUycsIGxlZnQgKyAzLCB0b3AgKyA1KTsKCXQuY2hhckNvbG9yKDE0MCwgMTYwLCAxOTApOwoJdC5wcmludCgnT3ZlcmxhcHMgdHdvIGFuZ2xlZCBzaW5lIGdyYXRpbmdzLicsIGxlZnQgKyAzLCB0b3AgKyA2KTsKCXQucHJpbnQoJ1NtYWxsIGFuZ2xlIHRpbHQgZm9ybXMgYmVhdCBiYW5kcy4nLCBsZWZ0ICsgMywgdG9wICsgNyk7Cgl0LmNoYXJDb2xvcig3MCwgMTAwLCAxNDApOwoJdC5wcmludCgnLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tJywgbGVmdCArIDMsIHRvcCArIDgpOwoJdC5jaGFyQ29sb3IoMTQwLCAyNTUsIDIwMCk7Cgl0LnByaW50KGBGUkVRIDE2LzE5IHwgQU5HTEUgQjogJHthbmdsZX0gUkFEYCwgbGVmdCArIDMsIHRvcCArIDkpOwp9KTsKCi8vIFR3byBzbGlnaHRseSBvZmZzZXQgZ3JhdGluZ3MgaW50ZXJmZXJlIHRvIHByb2R1Y2Ugc3dlZXBpbmcgbW9pcmUgYmVhdCBiYW5kcy4KY29uc3QgYmFuZHMgPSBtb2lyZSgxNiwgMTksIDAsIChjdHgpID0-IGFuZ2xlQXQoY3R4LnRpbWUpLCAwLjYsIDApLmNvbnRyYXN0KDEuMyk7CmNvbnN0IGdseXBocyA9IGJhbmRzLmNsb25lKCk7Cgp0LnN5bnRoKGJhbmRzLmNvbG9yKDEuMCwgMC44MiwgMC4zMikuY2hhcihnbHlwaHMpLmNlbGxDb2xvcigwLjAzLCAwLjAyLCAwLjAxKS5jaGFyTWFwKCcgLiw6Oz14WCNAJykpOwoKdC53aW5kb3dSZXNpemVkKCgpID0-IHsKCXQucmVzaXplQ2FudmFzKHdpbmRvdy5pbm5lcldpZHRoLCB3aW5kb3cuaW5uZXJIZWlnaHQpOwoJY29uc3Qgc2l6ZSA9IHdpbmRvdy5pbm5lcldpZHRoIDwgNzAwID8gOCA6IDE2OwoJdC5mb250U2l6ZShzaXplKTsKCWZvciAoY29uc3QgbGF5ZXIgb2YgdC5sYXllcnMuYWxsKSBsYXllci5mb250U2l6ZShzaXplKTsKfSk7" />

