---
layout: doc
editLink: false
title: scroll
description: Scroll coordinates in both X and Y directions.
category: Methods
api: true
owner: SynthSource
kind: Method
ecosystem: textmode.js
lastModified: 2026-11-28
---

[textmode.synth.js](../../../index.md) / [SynthSource](../../SynthSource.md) / scroll

# Method: scroll()

```ts
scroll(
   scrollX?, 
   scrollY?, 
   speedX?, 
   speedY?
): this;
```

Scroll coordinates in both X and Y directions.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `scrollX?` | [`SynthParameterValue`](../../../type-aliases/SynthParameterValue.md) | X scroll amount (default: 0.5) |
| `scrollY?` | [`SynthParameterValue`](../../../type-aliases/SynthParameterValue.md) | Y scroll amount (default: 0.5) |
| `speedX?` | [`SynthParameterValue`](../../../type-aliases/SynthParameterValue.md) | X scroll speed (default: 0.0) |
| `speedY?` | [`SynthParameterValue`](../../../type-aliases/SynthParameterValue.md) | Y scroll speed (default: 0.0) |

## Returns

`this`

## Example

<TextmodeApiSandbox profile="textmode.synth.js" language="javascript" title="scroll" encoded-code="Y29uc3QgdCA9IHRleHRtb2RlLmNyZWF0ZSh7Cgl3aWR0aDogd2luZG93LmlubmVyV2lkdGgsCgloZWlnaHQ6IHdpbmRvdy5pbm5lckhlaWdodCwKCWZvbnRTaXplOiB3aW5kb3cuaW5uZXJXaWR0aCA8IDcwMCA_IDggOiAxNiwKCXBsdWdpbnM6IFtTeW50aFBsdWdpbl0sCn0pOwoKY29uc3QgbGFiZWxMYXllciA9IHQubGF5ZXJzLmFkZCh7IGZvbnRTaXplOiB3aW5kb3cuaW5uZXJXaWR0aCA8IDcwMCA_IDggOiAxNiB9KTsKCi8vIFRpbGVkIGRpYW1vbmQtYW5kLXNxdWFyZSBxdWlsdCB3cmFwcyBzZWFtbGVzc2x5IGFzIGJvdGggYXhlcyBzY3JvbGwuCmNvbnN0IGRpYW1vbmRzID0gc2hhcGUoNCwgMC40OCwgMC4wMykucm90YXRlKDAuNzg1NCkucmVwZWF0KDQsIDQsIDAuNSkuY29sb3IoMS4wLCAwLjQ1LCAwLjI1KTsKY29uc3Qgc3F1YXJlcyA9IHNoYXBlKDQsIDAuMzQsIDAuMDMpLnJlcGVhdCg0LCA0KS5jb2xvcigwLjIsIDAuODUsIDAuOTUpOwpjb25zdCBxdWlsdCA9IGRpYW1vbmRzLmRpZmYoc3F1YXJlcykuc2Nyb2xsKDAsIDAsIDAuMjIsIDAuMTYpOwoKdC5zeW50aChxdWlsdC5jaGFyKHF1aWx0LmNsb25lKCkpLmNoYXJNYXAoJyAuOisqIyVAJykuY2VsbENvbG9yKDAuMDQsIDAuMDQsIDAuMDgpKTsKCmxhYmVsTGF5ZXIuZHJhdygoKSA9PiB7Cgljb25zdCBsZWZ0ID0gLU1hdGguZmxvb3IoKGxhYmVsTGF5ZXIuZ3JpZC5jb2xzIC0gMSkgLyAyKTsKCWNvbnN0IHRvcCA9IC1NYXRoLmZsb29yKGxhYmVsTGF5ZXIuZ3JpZC5yb3dzIC8gMik7Cgl0LmNsZWFyKCk7Cgl0LmNlbGxDb2xvcig2LCAxMCwgMjIpOwoJdC5wdXNoKCk7Cgl0LnRyYW5zbGF0ZShsZWZ0ICsgMiArIDM3IC8gMiwgdG9wICsgMiArIDggLyAyKTsKCXQuY2hhcignICcpOwoJdC5yZWN0KDM4LCA5KTsKCXQucG9wKCk7Cgl0LnByaW50QWxpZ24oJ2xlZnQnLCAndG9wJyk7Cgl0LmNoYXJDb2xvcigxMjAsIDI0MCwgMTgwKTsKCXQucHJpbnQoJ1NZTlRIU09VUkNFLlNDUk9MTCcsIGxlZnQgKyAzLCB0b3AgKyAzKTsKCXQuY2hhckNvbG9yKDcwLCAxMDAsIDE0MCk7Cgl0LnByaW50KCctLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0nLCBsZWZ0ICsgMywgdG9wICsgNCk7Cgl0LmNoYXJDb2xvcigxNDAsIDIxMCwgMjU1KTsKCXQucHJpbnQoJ0NPTkNFUFQ6IDJEIENPT1JESU5BVEUgU0NST0xMJywgbGVmdCArIDMsIHRvcCArIDUpOwoJdC5jaGFyQ29sb3IoMTQwLCAxNjAsIDE5MCk7Cgl0LnByaW50KCdTaGlmdHMgYm90aCBYIGFuZCBZIGNvb3JkaW5hdGVzLicsIGxlZnQgKyAzLCB0b3AgKyA2KTsKCXQucHJpbnQoJ1dyYXBzIHNlYW1sZXNzbHkgYWNyb3NzIHRpbGUgZWRnZXMuJywgbGVmdCArIDMsIHRvcCArIDcpOwoJdC5jaGFyQ29sb3IoNzAsIDEwMCwgMTQwKTsKCXQucHJpbnQoJy0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLScsIGxlZnQgKyAzLCB0b3AgKyA4KTsKCXQuY2hhckNvbG9yKDE0MCwgMjU1LCAyMDApOwoJdC5wcmludCgnU1BFRUQgWDogKzAuMjIvUyB8IFNQRUVEIFk6ICswLjE2L1MnLCBsZWZ0ICsgMywgdG9wICsgOSk7Cn0pOwoKdC53aW5kb3dSZXNpemVkKCgpID0-IHsKCXQucmVzaXplQ2FudmFzKHdpbmRvdy5pbm5lcldpZHRoLCB3aW5kb3cuaW5uZXJIZWlnaHQpOwoJY29uc3Qgc2l6ZSA9IHdpbmRvdy5pbm5lcldpZHRoIDwgNzAwID8gOCA6IDE2OwoJdC5mb250U2l6ZShzaXplKTsKCWZvciAoY29uc3QgbGF5ZXIgb2YgdC5sYXllcnMuYWxsKSBsYXllci5mb250U2l6ZShzaXplKTsKfSk7" />

