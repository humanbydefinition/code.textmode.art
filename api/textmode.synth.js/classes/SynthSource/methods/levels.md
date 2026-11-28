---
layout: doc
editLink: false
title: levels
description: Adjust input/output levels and gamma for precise tonal control.
category: Methods
api: true
owner: SynthSource
kind: Method
ecosystem: textmode.js
lastModified: 2026-11-28
---

[textmode.synth.js](../../../index.md) / [SynthSource](../../SynthSource.md) / levels

# Method: levels()

```ts
levels(
   inMin?, 
   inMax?, 
   outMin?, 
   outMax?, 
   gamma?
): this;
```

Adjust input/output levels and gamma for precise tonal control.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `inMin?` | [`SynthParameterValue`](../../../type-aliases/SynthParameterValue.md) | Input minimum (default: 0.0) |
| `inMax?` | [`SynthParameterValue`](../../../type-aliases/SynthParameterValue.md) | Input maximum (default: 1.0) |
| `outMin?` | [`SynthParameterValue`](../../../type-aliases/SynthParameterValue.md) | Output minimum (default: 0.0) |
| `outMax?` | [`SynthParameterValue`](../../../type-aliases/SynthParameterValue.md) | Output maximum (default: 1.0) |
| `gamma?` | [`SynthParameterValue`](../../../type-aliases/SynthParameterValue.md) | Gamma correction (default: 1.0) |

## Returns

`this`

## Example

<TextmodeApiSandbox profile="textmode.synth.js" language="javascript" title="levels" encoded-code="Y29uc3QgdCA9IHRleHRtb2RlLmNyZWF0ZSh7Cgl3aWR0aDogd2luZG93LmlubmVyV2lkdGgsCgloZWlnaHQ6IHdpbmRvdy5pbm5lckhlaWdodCwKCWZvbnRTaXplOiB3aW5kb3cuaW5uZXJXaWR0aCA8IDcwMCA_IDggOiAxNiwKCXBsdWdpbnM6IFtTeW50aFBsdWdpbl0sCn0pOwoKY29uc3QgbGFiZWxMYXllciA9IHQubGF5ZXJzLmFkZCh7IGZvbnRTaXplOiB3aW5kb3cuaW5uZXJXaWR0aCA8IDcwMCA_IDggOiAxNiB9KTsKbGV0IGluTWluID0gMC4wNTsKbGV0IGluTWF4ID0gMC45NTsKCi8vIFNvZnQgbWlkLXJhbmdlIHBsYXNtYSArIGN5YW4gd2F2ZSBsZXRzIGxldmVscygpIGNydW5jaCBzaGFkb3dzIGFuZCBwZWFrcy4KY29uc3QgYmFzZUZpZWxkID0gcGxhc21hKDUsIDAuMjUsIDAsIDAuNykKCS5jb2xvcigwLjI1LCAwLjksIDAuOTUpCgkuYWRkKG9zYyg2LCAwLjEsIDAuOCkucm90YXRlKDAuOCkuY29sb3IoMC4xNSwgMC40NSwgMS4wKSwgMC4zOCk7Cgpjb25zdCBvdXQgPSBiYXNlRmllbGQubGV2ZWxzKAoJKGN0eCkgPT4gewoJCWNvbnN0IHN3ZWVwID0gMC41ICsgMC41ICogTWF0aC5zaW4oY3R4LnRpbWUgKiAxLjEpOwoJCWluTWluID0gMC4wNCArIHN3ZWVwICogMC4zOwoJCWluTWF4ID0gMC45NiAtIHN3ZWVwICogMC4zOwoJCXJldHVybiBpbk1pbjsKCX0sCgkoY3R4KSA9PiAwLjk2IC0gKDAuNSArIDAuNSAqIE1hdGguc2luKGN0eC50aW1lICogMS4xKSkgKiAwLjMsCgkwLjAsCgkxLjAsCgkxLjAKKTsKCmNvbnN0IGdseXBocyA9IG91dC5jbG9uZSgpOwp0LnN5bnRoKG91dC5jaGFyKGdseXBocykuY2hhck1hcCgnIC46LT0rKiMlQCcpLmNlbGxDb2xvcigwLjAxLCAwLjA0LCAwLjA3KSk7CgpsYWJlbExheWVyLmRyYXcoKCkgPT4gewoJY29uc3QgbGVmdCA9IC1NYXRoLmZsb29yKChsYWJlbExheWVyLmdyaWQuY29scyAtIDEpIC8gMik7Cgljb25zdCB0b3AgPSAtTWF0aC5mbG9vcihsYWJlbExheWVyLmdyaWQucm93cyAvIDIpOwoJdC5jbGVhcigpOwoJdC5jZWxsQ29sb3IoNiwgMTAsIDIyKTsKCXQucHVzaCgpOwoJdC50cmFuc2xhdGUobGVmdCArIDIgKyAzNyAvIDIsIHRvcCArIDIgKyA4IC8gMik7Cgl0LmNoYXIoJyAnKTsKCXQucmVjdCgzOCwgOSk7Cgl0LnBvcCgpOwoJdC5wcmludEFsaWduKCdsZWZ0JywgJ3RvcCcpOwoJdC5jaGFyQ29sb3IoMTIwLCAyNDAsIDE4MCk7Cgl0LnByaW50KCdTWU5USFNPVVJDRS5MRVZFTFMnLCBsZWZ0ICsgMywgdG9wICsgMyk7Cgl0LmNoYXJDb2xvcig3MCwgMTAwLCAxNDApOwoJdC5wcmludCgnLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tJywgbGVmdCArIDMsIHRvcCArIDQpOwoJdC5jaGFyQ29sb3IoMTQwLCAyMTAsIDI1NSk7Cgl0LnByaW50KCdDT05DRVBUOiBJTlBVVC9PVVRQVVQgTEVWRUxTJywgbGVmdCArIDMsIHRvcCArIDUpOwoJdC5jaGFyQ29sb3IoMTQwLCAxNjAsIDE5MCk7Cgl0LnByaW50KCdSZW1hcHMgW2luTWluLCBpbk1heF0gdG8gb3V0cHV0LicsIGxlZnQgKyAzLCB0b3AgKyA2KTsKCXQucHJpbnQoJ05hcnJvd2luZyBpbnB1dCBib29zdHMgY29udHJhc3QuJywgbGVmdCArIDMsIHRvcCArIDcpOwoJdC5jaGFyQ29sb3IoNzAsIDEwMCwgMTQwKTsKCXQucHJpbnQoJy0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLScsIGxlZnQgKyAzLCB0b3AgKyA4KTsKCXQuY2hhckNvbG9yKDE0MCwgMjU1LCAyMDApOwoJdC5wcmludChgSU46ICR7aW5NaW4udG9GaXhlZCgyKX0uLiR7aW5NYXgudG9GaXhlZCgyKX0gfCBPVVQ6IDAuMDAuLjEuMDBgLCBsZWZ0ICsgMywgdG9wICsgOSk7Cn0pOwoKdC53aW5kb3dSZXNpemVkKCgpID0-IHsKCXQucmVzaXplQ2FudmFzKHdpbmRvdy5pbm5lcldpZHRoLCB3aW5kb3cuaW5uZXJIZWlnaHQpOwoJY29uc3Qgc2l6ZSA9IHdpbmRvdy5pbm5lcldpZHRoIDwgNzAwID8gOCA6IDE2OwoJdC5mb250U2l6ZShzaXplKTsKCWZvciAoY29uc3QgbGF5ZXIgb2YgdC5sYXllcnMuYWxsKSBsYXllci5mb250U2l6ZShzaXplKTsKfSk7" />

