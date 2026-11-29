---
layout: doc
editLink: false
title: src
description: Sample a source for synth compositions.
category: Functions
api: true
kind: Function
ecosystem: textmode.js
lastModified: 2026-11-28
---

[textmode.synth.js](../index.md) / src

# Function: src()

```ts
function src(source?): SynthSource;
```

Sample a source for synth compositions.

This is the core of feedback loops and source sampling - it reads from various sources,
enabling effects like trails, motion blur, image processing, and recursive patterns.

**Three modes of operation:**

1. **Self-feedback** (`src()` with no arguments): Samples from the previous frame
   - Context-aware: automatically samples the appropriate texture based on compilation context
   - Inside `char(...)` → samples previous frame's character data
   - Inside `charColor(...)` → samples previous frame's primary color
   - Inside `cellColor(...)` → samples previous frame's cell color

2. **Cross-layer sampling** (`src(layer)`): Samples from another layer's output
   - Enables hydra-style multi-output compositions
   - Context-aware based on current compilation target

3. **TextmodeSource sampling** (`src(image)` or `src(video)`): Samples from loaded media
   - Works with TextmodeImage and TextmodeVideo loaded via `t.loadImage()` or `t.loadVideo()`
   - Samples directly from the source texture

Equivalent to hydra's `src(o0)`.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `source?` | \| `TextmodeLayer` \| `TextmodeSource` \| (() => `TextmodeLayer` \| `TextmodeSource` \| `undefined`) | Optional source to sample from: TextmodeLayer for cross-layer, or TextmodeImage/TextmodeVideo for media |

## Returns

[`SynthSource`](../classes/SynthSource.md)

A new SynthSource that samples the specified source or self

## Example

<TextmodeApiSandbox profile="textmode.synth.js" language="javascript" title="src" encoded-code="Y29uc3QgdCA9IHRleHRtb2RlLmNyZWF0ZSh7Cgl3aWR0aDogd2luZG93LmlubmVyV2lkdGgsCgloZWlnaHQ6IHdpbmRvdy5pbm5lckhlaWdodCwKCWZvbnRTaXplOiB3aW5kb3cuaW5uZXJXaWR0aCA8IDcwMCA_IDggOiAxNiwKCXBsdWdpbnM6IFtTeW50aFBsdWdpbl0sCn0pOwoKY29uc3QgbGFiZWxMYXllciA9IHQubGF5ZXJzLmFkZCh7IGZvbnRTaXplOiB3aW5kb3cuaW5uZXJXaWR0aCA8IDcwMCA_IDggOiAxNiB9KTsKY29uc3QgZml0WCA9ICh7IGNvbHMsIHJvd3MgfSkgPT4gKGNvbHMgPiByb3dzID8gcm93cyAvIGNvbHMgOiAxKTsKY29uc3QgZml0WSA9ICh7IGNvbHMsIHJvd3MgfSkgPT4gKHJvd3MgPiBjb2xzID8gY29scyAvIHJvd3MgOiAxKTsKCmNvbnN0IG9yYml0ZXIgPSBzaGFwZSgzMiwgMC4yNCwgMC4xNCkKCS5zY2FsZSgxLCBmaXRYLCBmaXRZKQoJLnNjcm9sbCgKCQkoeyB0aW1lIH0pID0-IDAuMjYgKiBNYXRoLmNvcyh0aW1lICogMS40KSwKCQkoeyB0aW1lIH0pID0-IDAuMjYgKiBNYXRoLnNpbih0aW1lICogMS40KQoJKQoJLmNvbG9yKDAuNzUsIDEuMCwgMC45MikKCS5sdW1hKDAuMDUsIDAuMDUpOwoKLy8gRGVyaXZlIGdseXBocyBmcm9tIGx1bWluYW5jZSB3aXRob3V0IGNsb25pbmcgc3JjKCkgaW50byAuY2hhcigpLCBiZWNhdXNlIHNyYygpIGluCi8vIHRoZSBjaGFyIGNoYW5uZWwgc2FtcGxlcyBwYWNrZWQgZ2x5cGggaW5kaWNlcyByYXRoZXIgdGhhbiBjb250aW51b3VzIGJyaWdodG5lc3MuCmNvbnN0IGZlZWRiYWNrID0gc3JjKCkuc2NhbGUoMC45NzUpLnJvdGF0ZSgwLjAyNSkuY29sb3IoMC45NywgMC45NSwgMC45OSkubGF5ZXIob3JiaXRlcik7Cgp0LnN5bnRoKGZlZWRiYWNrLmNoYXJNYXAoJyAuOi09KyojJUAnKS5jZWxsQ29sb3IoMC4wMiwgMC4wMywgMC4wNykpOwoKbGFiZWxMYXllci5kcmF3KCgpID0-IHsKCXQuY2xlYXIoKTsKCWNvbnN0IHsgY29scywgcm93cyB9ID0gbGFiZWxMYXllci5ncmlkOwoJY29uc3QgW2xlZnQsIHRvcF0gPSBbLU1hdGguZmxvb3IoKGNvbHMgLSAxKSAvIDIpLCAtTWF0aC5mbG9vcihyb3dzIC8gMildOwoJY29uc3QgZGVnID0gTWF0aC5yb3VuZCgoKHQuc2VjcyAqIDEuNCAqIDE4MCkgLyBNYXRoLlBJKSAlIDM2MCk7Cgljb25zdCBzdGF0dXMgPSBgT3JiaXQ6ICR7ZGVnfSBkZWcgfCBab29tOiAwLjk3NWA7Cgljb25zdCB3aWR0aCA9IE1hdGgubWF4KDM2LCBbLi4uc3RhdHVzXS5sZW5ndGgpICsgMjsKCgl0LmNlbGxDb2xvcig2LCAxMCwgMjIpOwoJdC5wdXNoKCk7Cgl0LnRyYW5zbGF0ZShsZWZ0ICsgKHdpZHRoICsgMykgLyAyLCB0b3AgKyAoNyArIDUpIC8gMik7Cgl0LnJlY3Qod2lkdGgsIDcgKyAyKTsKCXQucG9wKCk7CgoJdC5wcmludEFsaWduKCdsZWZ0JywgJ3RvcCcpOwoJdC5jaGFyQ29sb3IoMTIwLCAyNDAsIDE4MCk7Cgl0LnByaW50KCdTWU5USFNPVVJDRS5TUkMnLCBsZWZ0ICsgMywgdG9wICsgMyk7Cgl0LmNoYXJDb2xvcig3MCwgMTAwLCAxNDApOwoJdC5wcmludCgnLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tJywgbGVmdCArIDMsIHRvcCArIDQpOwoJdC5jaGFyQ29sb3IoMTQwLCAyMTAsIDI1NSk7Cgl0LnByaW50KCdDT05DRVBUOiBTRUxGIEZFRURCQUNLIExPT1AnLCBsZWZ0ICsgMywgdG9wICsgNSk7Cgl0LmNoYXJDb2xvcigxNDAsIDE2MCwgMTkwKTsKCXQucHJpbnQoJ3NyYygpIHNhbXBsZXMgdGhlIHByZXZpb3VzIGZyYW1lLicsIGxlZnQgKyAzLCB0b3AgKyA2KTsKCXQucHJpbnQoJ0VhY2ggcGFzcyBzY2FsZXMsIHR1cm5zLCBhbmQgZmFkZXMuJywgbGVmdCArIDMsIHRvcCArIDcpOwoJdC5jaGFyQ29sb3IoNzAsIDEwMCwgMTQwKTsKCXQucHJpbnQoJy0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLScsIGxlZnQgKyAzLCB0b3AgKyA4KTsKCXQuY2hhckNvbG9yKDE0MCwgMjU1LCAyMDApOwoJdC5wcmludChzdGF0dXMsIGxlZnQgKyAzLCB0b3AgKyA5KTsKfSk7Cgp0LndpbmRvd1Jlc2l6ZWQoKCkgPT4gewoJdC5yZXNpemVDYW52YXMod2luZG93LmlubmVyV2lkdGgsIHdpbmRvdy5pbm5lckhlaWdodCk7Cgljb25zdCBzaXplID0gd2luZG93LmlubmVyV2lkdGggPCA3MDAgPyA4IDogMTY7Cgl0LmZvbnRTaXplKHNpemUpOwoJZm9yIChjb25zdCBsYXllciBvZiB0LmxheWVycy5hbGwpIGxheWVyLmZvbnRTaXplKHNpemUpOwp9KTs" />

