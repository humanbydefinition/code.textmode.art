---
layout: doc
editLink: false
title: voronoi
description: Generate voronoi patterns.
category: Functions
api: true
kind: Function
ecosystem: textmode.js
lastModified: 2026-11-28
---

[textmode.synth.js](../index.md) / voronoi

# Function: voronoi()

```ts
function voronoi(
   scale?, 
   speed?, 
   blending?
): SynthSource;
```

Generate voronoi patterns.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `scale?` | `number` \| `number`[] \| ((`ctx`) => `number`) | Scale of voronoi cells (default: 5.0) |
| `speed?` | `number` \| `number`[] \| ((`ctx`) => `number`) | Animation speed (default: 0.3) |
| `blending?` | `number` \| `number`[] \| ((`ctx`) => `number`) | Blending between cell regions (default: 0.3) |

## Returns

[`SynthSource`](../classes/SynthSource.md)

## Example

<TextmodeApiSandbox profile="textmode.synth.js" language="javascript" title="voronoi" encoded-code="Y29uc3QgdCA9IHRleHRtb2RlLmNyZWF0ZSh7Cgl3aWR0aDogd2luZG93LmlubmVyV2lkdGgsCgloZWlnaHQ6IHdpbmRvdy5pbm5lckhlaWdodCwKCWZvbnRTaXplOiB3aW5kb3cuaW5uZXJXaWR0aCA8IDcwMCA_IDggOiAxNiwKCXBsdWdpbnM6IFtTeW50aFBsdWdpbl0sCn0pOwoKY29uc3QgbGFiZWxMYXllciA9IHQubGF5ZXJzLmFkZCh7IGZvbnRTaXplOiB3aW5kb3cuaW5uZXJXaWR0aCA8IDcwMCA_IDggOiAxNiB9KTsKY29uc3QgYmxlbmRzID0gWzAuMDUsIDAuMzUsIDAuNzVdOwpjb25zdCBibGVuZE1vZGVzID0gWydjcnlzdGFsJywgJ3NoYWRlZCcsICdvcmdhbmljJ107Cgpjb25zdCBjZWxscyA9IHZvcm9ub2koNC41LCAwLjM1LCBibGVuZHMuZmFzdCgwLjQpKS5sZXZlbHMoMC4wNSwgMC44NSwgMC4wNSwgMS4wKTsKCnQuc3ludGgoY2VsbHMuY2xvbmUoKS5jb2xvcigwLjU1LCAwLjk1LCAxLjApLmNoYXIoY2VsbHMpLmNoYXJNYXAoJyAuOi09KyojJUAnKS5jZWxsQ29sb3IoMC4wMiwgMC4wNSwgMC4xKSk7CgpsYWJlbExheWVyLmRyYXcoKCkgPT4gewoJdC5jbGVhcigpOwoJY29uc3QgeyBjb2xzLCByb3dzIH0gPSBsYWJlbExheWVyLmdyaWQ7Cgljb25zdCBbbGVmdCwgdG9wXSA9IFstTWF0aC5mbG9vcigoY29scyAtIDEpIC8gMiksIC1NYXRoLmZsb29yKHJvd3MgLyAyKV07Cgljb25zdCBzdGVwID0gTWF0aC5mbG9vcih0LnNlY3MgKiAwLjQpICUgYmxlbmRzLmxlbmd0aDsKCWNvbnN0IHN0YXR1cyA9IGBCbGVuZDogJHtibGVuZHNbc3RlcF0udG9GaXhlZCgyKX0gKCR7YmxlbmRNb2Rlc1tzdGVwXX0pIHwgU2NhbGU6IDQuNWA7Cgljb25zdCB3aWR0aCA9IE1hdGgubWF4KDM2LCBbLi4uc3RhdHVzXS5sZW5ndGgpICsgMjsKCgl0LmNlbGxDb2xvcig2LCAxMCwgMjIpOwoJdC5wdXNoKCk7Cgl0LnRyYW5zbGF0ZShsZWZ0ICsgKHdpZHRoICsgMykgLyAyLCB0b3AgKyAoNyArIDUpIC8gMik7Cgl0LnJlY3Qod2lkdGgsIDcgKyAyKTsKCXQucG9wKCk7CgoJdC5wcmludEFsaWduKCdsZWZ0JywgJ3RvcCcpOwoJdC5jaGFyQ29sb3IoMTIwLCAyNDAsIDE4MCk7Cgl0LnByaW50KCdTWU5USFNPVVJDRS5WT1JPTk9JJywgbGVmdCArIDMsIHRvcCArIDMpOwoJdC5jaGFyQ29sb3IoNzAsIDEwMCwgMTQwKTsKCXQucHJpbnQoJy0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLScsIGxlZnQgKyAzLCB0b3AgKyA0KTsKCXQuY2hhckNvbG9yKDE0MCwgMjEwLCAyNTUpOwoJdC5wcmludCgnQ09OQ0VQVDogVk9ST05PSSBDRUxMVUxBUiBGSUVMRCcsIGxlZnQgKyAzLCB0b3AgKyA1KTsKCXQuY2hhckNvbG9yKDE0MCwgMTYwLCAxOTApOwoJdC5wcmludCgnU3RlcHMgYmxlbmRpbmc6IGNyeXN0YWwgdG8gc29mdC4nLCBsZWZ0ICsgMywgdG9wICsgNik7Cgl0LnByaW50KCdDZWxsIHZhbHVlIG1hcHMgYm90aCBjb2xvciAmIGdseXBoLicsIGxlZnQgKyAzLCB0b3AgKyA3KTsKCXQuY2hhckNvbG9yKDcwLCAxMDAsIDE0MCk7Cgl0LnByaW50KCctLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0nLCBsZWZ0ICsgMywgdG9wICsgOCk7Cgl0LmNoYXJDb2xvcigxNDAsIDI1NSwgMjAwKTsKCXQucHJpbnQoc3RhdHVzLCBsZWZ0ICsgMywgdG9wICsgOSk7Cn0pOwoKdC53aW5kb3dSZXNpemVkKCgpID0-IHsKCXQucmVzaXplQ2FudmFzKHdpbmRvdy5pbm5lcldpZHRoLCB3aW5kb3cuaW5uZXJIZWlnaHQpOwoJY29uc3Qgc2l6ZSA9IHdpbmRvdy5pbm5lcldpZHRoIDwgNzAwID8gOCA6IDE2OwoJdC5mb250U2l6ZShzaXplKTsKCWZvciAoY29uc3QgbGF5ZXIgb2YgdC5sYXllcnMuYWxsKSBsYXllci5mb250U2l6ZShzaXplKTsKfSk7" />

