---
layout: doc
editLink: false
title: osc
description: Generate oscillating patterns using sine waves.
category: Functions
api: true
kind: Function
ecosystem: textmode.js
lastModified: 2026-11-28
---

[textmode.synth.js](../index.md) / osc

# Function: osc()

```ts
function osc(
   frequency?, 
   sync?, 
   offset?
): SynthSource;
```

Generate oscillating patterns using sine waves.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `frequency?` | `number` \| `number`[] \| ((`ctx`) => `number`) | Frequency of the oscillation (default: 60.0) |
| `sync?` | `number` \| `number`[] \| ((`ctx`) => `number`) | Synchronization offset (default: 0.1) |
| `offset?` | `number` \| `number`[] \| ((`ctx`) => `number`) | Phase offset (default: 0.0) |

## Returns

[`SynthSource`](../classes/SynthSource.md)

## Example

<TextmodeApiSandbox profile="textmode.synth.js" language="javascript" title="osc" encoded-code="Y29uc3QgdCA9IHRleHRtb2RlLmNyZWF0ZSh7Cgl3aWR0aDogd2luZG93LmlubmVyV2lkdGgsCgloZWlnaHQ6IHdpbmRvdy5pbm5lckhlaWdodCwKCWZvbnRTaXplOiB3aW5kb3cuaW5uZXJXaWR0aCA8IDcwMCA_IDggOiAxNiwKCXBsdWdpbnM6IFtTeW50aFBsdWdpbl0sCn0pOwoKY29uc3QgbGFiZWxMYXllciA9IHQubGF5ZXJzLmFkZCh7IGZvbnRTaXplOiB3aW5kb3cuaW5uZXJXaWR0aCA8IDcwMCA_IDggOiAxNiB9KTsKY29uc3QgZnJlcXVlbmNpZXMgPSBbOCwgMTYsIDI0XTsKY29uc3QgZnJlcUF0ID0gKHNlY3MpID0-IGZyZXF1ZW5jaWVzW01hdGguZmxvb3Ioc2VjcyAqIDAuNDUpICUgZnJlcXVlbmNpZXMubGVuZ3RoXTsKCmxhYmVsTGF5ZXIuZHJhdygoKSA9PiB7Cgljb25zdCB7IGNvbHMsIHJvd3MgfSA9IGxhYmVsTGF5ZXIuZ3JpZDsKCWNvbnN0IGxlZnQgPSAtTWF0aC5mbG9vcigoY29scyAtIDEpIC8gMik7Cgljb25zdCB0b3AgPSAtTWF0aC5mbG9vcihyb3dzIC8gMik7Cgljb25zdCByb3dDb3VudCA9IDc7Cgljb25zdCB3aWR0aCA9IDM4OwoJY29uc3QgZnJlcSA9IGZyZXFBdCh0LnNlY3MpOwoJdC5jbGVhcigpOwoJdC5jZWxsQ29sb3IoNiwgMTAsIDIyKTsKCXQucHVzaCgpOwoJdC50cmFuc2xhdGUobGVmdCArICh3aWR0aCArIDMpIC8gMiwgdG9wICsgKHJvd0NvdW50ICsgNSkgLyAyKTsKCXQucmVjdCh3aWR0aCwgcm93Q291bnQgKyAyKTsKCXQucG9wKCk7Cgl0LnByaW50QWxpZ24oJ2xlZnQnLCAndG9wJyk7Cgl0LmNoYXJDb2xvcigxMjAsIDI0MCwgMTgwKTsKCXQucHJpbnQoJ1NZTlRIU09VUkNFLk9TQycsIGxlZnQgKyAzLCB0b3AgKyAzKTsKCXQuY2hhckNvbG9yKDcwLCAxMDAsIDE0MCk7Cgl0LnByaW50KCctLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0nLCBsZWZ0ICsgMywgdG9wICsgNCk7Cgl0LmNoYXJDb2xvcigxNDAsIDIxMCwgMjU1KTsKCXQucHJpbnQoJ0NPTkNFUFQ6IFNJTkUgV0FWRSBPU0NJTExBVE9SJywgbGVmdCArIDMsIHRvcCArIDUpOwoJdC5jaGFyQ29sb3IoMTQwLCAxNjAsIDE5MCk7Cgl0LnByaW50KCdHZW5lcmF0ZXMgc2Nyb2xsaW5nIFJHQiBzaW5lIGJhbmRzLicsIGxlZnQgKyAzLCB0b3AgKyA2KTsKCXQucHJpbnQoJ29mZnNldCBzaGlmdHMgUiwgRywgYW5kIEIgcGhhc2VzLicsIGxlZnQgKyAzLCB0b3AgKyA3KTsKCXQuY2hhckNvbG9yKDcwLCAxMDAsIDE0MCk7Cgl0LnByaW50KCctLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0nLCBsZWZ0ICsgMywgdG9wICsgOCk7Cgl0LmNoYXJDb2xvcigxNDAsIDI1NSwgMjAwKTsKCXQucHJpbnQoYEZSRVEgJHtmcmVxfSB8IFNZTkMgMC4xOCB8IE9GRlNFVCAwLjZgLCBsZWZ0ICsgMywgdG9wICsgOSk7Cn0pOwoKLy8gUHVyZSBSR0Igc2luZSBiYW5kczogZnJlcXVlbmN5IHN0ZXBzIGFjcm9zcyBbOCwgMTYsIDI0XSB3aGlsZSBvZmZzZXQ9MC42IHNlcGFyYXRlcyBSL0cvQiBmcmluZ2VzLgpjb25zdCBiYW5kcyA9IG9zYygoY3R4KSA9PiBmcmVxQXQoY3R4LnRpbWUpLCAwLjE4LCAwLjYpOwpjb25zdCBnbHlwaHMgPSBiYW5kcy5jbG9uZSgpOwoKdC5zeW50aChiYW5kcy5jaGFyKGdseXBocykuY2VsbENvbG9yKDAuMDIsIDAuMDMsIDAuMDgpLmNoYXJNYXAoJyAuOi09KyojJUAnKSk7Cgp0LndpbmRvd1Jlc2l6ZWQoKCkgPT4gewoJdC5yZXNpemVDYW52YXMod2luZG93LmlubmVyV2lkdGgsIHdpbmRvdy5pbm5lckhlaWdodCk7Cgljb25zdCBzaXplID0gd2luZG93LmlubmVyV2lkdGggPCA3MDAgPyA4IDogMTY7Cgl0LmZvbnRTaXplKHNpemUpOwoJZm9yIChjb25zdCBsYXllciBvZiB0LmxheWVycy5hbGwpIGxheWVyLmZvbnRTaXplKHNpemUpOwp9KTs" />

