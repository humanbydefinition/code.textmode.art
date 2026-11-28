---
layout: doc
editLink: false
title: TextmodeVideo
description: Video source for textmode rendering.
category: Classes
api: true
namespace: media
kind: Class
lastModified: 2026-11-28
hasConstructor: false
---

[textmode.js](../../../index.md) / [media](../index.md) / TextmodeVideo

# Class: TextmodeVideo

Video source for textmode rendering.

Create one with [Textmodifier.loadVideo](../../../classes/Textmodifier/methods/loadVideo.md), draw it with [Textmodifier.image](../../../classes/Textmodifier/methods/image.md),
control playback with video methods, and configure conversion through inherited
chainable methods.

## Example

<TextmodeApiSandbox profile="textmode.js" language="javascript" title="TextmodeVideo" encoded-code="Y29uc3QgVklERU9fVVJMID0gJ2h0dHBzOi8vaW50ZXJhY3RpdmUtZXhhbXBsZXMubWRuLm1vemlsbGEubmV0L21lZGlhL2NjMC12aWRlb3MvZmxvd2VyLm1wNCc7CmNvbnN0IHQgPSB0ZXh0bW9kZS5jcmVhdGUoewoJd2lkdGg6IHdpbmRvdy5pbm5lcldpZHRoLAoJaGVpZ2h0OiB3aW5kb3cuaW5uZXJIZWlnaHQsCglmb250U2l6ZTogd2luZG93LmlubmVyV2lkdGggPCA3MDAgPyA4IDogMTYsCn0pOwpjb25zdCBsYWJlbExheWVyID0gdC5sYXllcnMuYWRkKHsgZm9udFNpemU6IHdpbmRvdy5pbm5lcldpZHRoIDwgNzAwID8gOCA6IDE2IH0pOwoKZnVuY3Rpb24gZHJhd0xhYmVsKHJvd3MpIHsKCWNvbnN0IFtsZWZ0LCB0b3BdID0gWy1NYXRoLmZsb29yKChsYWJlbExheWVyLmdyaWQuY29scyAtIDEpIC8gMiksIC1NYXRoLmZsb29yKGxhYmVsTGF5ZXIuZ3JpZC5yb3dzIC8gMildOwoJY29uc3Qgd2lkdGggPSBNYXRoLm1heCguLi5yb3dzLm1hcCgoW3RleHRdKSA9PiBbLi4udGV4dF0ubGVuZ3RoKSkgKyAyOwoJdC5jbGVhcigpOwoJdC5wcmludEFsaWduKCdsZWZ0JywgJ3RvcCcpOwoJdC5wdXNoKCk7Cgl0LnRyYW5zbGF0ZShsZWZ0ICsgMiArICh3aWR0aCAtIDEpIC8gMiwgdG9wICsgMiArIChyb3dzLmxlbmd0aCArIDEpIC8gMik7Cgl0LmNlbGxDb2xvcig2LCAxMCwgMjIpOwoJdC5yZWN0KHdpZHRoLCByb3dzLmxlbmd0aCArIDIpOwoJdC5yZXNldE1hdHJpeCgpOwoJcm93cy5mb3JFYWNoKChbdGV4dCwgY29sb3JdLCByb3dJbmRleCkgPT4gewoJCXQuY2hhckNvbG9yKGNvbG9yWzBdLCBjb2xvclsxXSwgY29sb3JbMl0pOwoJCXQucHJpbnQodGV4dCwgbGVmdCArIDMsIHRvcCArIDMgKyByb3dJbmRleCk7Cgl9KTsKCXQucG9wKCk7Cn0KCi8vIGxvYWRWaWRlbygpIGNyZWF0ZXMgYSB2aWRlbyBlbGVtZW50IGFuZCB1cGxvYWRzIGl0cyBmcmFtZXMgYXMgYSB0ZXh0dXJlLgpsZXQgdmlkZW8gPSBudWxsOwpjb25zdCBzdGFnZXMgPSBbJ1VSTCcsICdFTEVNRU5UJywgJ1RFWFRVUkUnLCAndC5pbWFnZSgpJ107Cgp0LnNldHVwKGFzeW5jICgpID0-IHsKCXZpZGVvID0gYXdhaXQgdC5sb2FkVmlkZW8oVklERU9fVVJMKS5jYXRjaCgoKSA9PiBudWxsKTsKCWlmICghdmlkZW8pIHJldHVybjsKCXZpZGVvLmNoYXJhY3RlcnMoJyAuOi09KyojJUAnKS52b2x1bWUoMCkubG9vcCh0cnVlKTsKCWF3YWl0IHZpZGVvLnBsYXkoKTsKfSk7Cgp0LmRyYXcoKCkgPT4gewoJdC5iYWNrZ3JvdW5kKDQsIDksIDE0KTsKCWNvbnN0IHRhbGwgPSB0LmdyaWQucm93cyA-IDQ1OwoJY29uc3Qgc3RhZ2VXaWR0aCA9IE1hdGgubWluKHRhbGwgPyA0NiA6IDM0LCB0LmdyaWQuY29scyAtIDQpOwoJY29uc3Qgc3RhZ2VIZWlnaHQgPSBNYXRoLmZsb29yKChzdGFnZVdpZHRoICogOSkgLyAxNik7Cgljb25zdCBjZW50ZXJZID0gdGFsbCA_IDIgOiA1OwoJY29uc3QgYWN0aXZlU3RhZ2UgPSBNYXRoLmZsb29yKHQuZnJhbWVDb3VudCAvIDUwKSAlIHN0YWdlcy5sZW5ndGg7CgoJdC5wcmludEFsaWduKCdjZW50ZXInLCAnbWlkZGxlJyk7Cgl0LnB1c2goKTsKCXQudHJhbnNsYXRlKDAsIGNlbnRlclkpOwoJdC5jZWxsQ29sb3IoOCwgMzAsIDMyKTsKCXQucmVjdChzdGFnZVdpZHRoICsgMiwgc3RhZ2VIZWlnaHQgKyAyKTsKCWlmICh2aWRlbykgewoJCXQuaW1hZ2UodmlkZW8sIHN0YWdlV2lkdGgsIHN0YWdlSGVpZ2h0KTsKCX0gZWxzZSB7CgkJdC5jaGFyQ29sb3IoOTYsIDIxNCwgMjAwKTsKCQl0LnByaW50KCdBQ1FVSVJJTkcgU09VUkNFJywgMCwgMCk7Cgl9Cgl0LnBvcCgpOwoKCWlmICh0YWxsKSB7CgkJdC5jaGFyQ29sb3IoMTIwLCAyMzAsIDE5MCk7CgkJdC5wcmludCgnU0lHTkFMIEFDUVVJU0lUSU9OJywgMCwgLU1hdGguZmxvb3IodC5ncmlkLnJvd3MgLyAyKSArIDE0KTsKCQlzdGFnZXMuZm9yRWFjaCgobmFtZSwgaW5kZXgpID0-IHsKCQkJY29uc3QgaXNBY3RpdmUgPSBpbmRleCA9PT0gYWN0aXZlU3RhZ2U7CgkJCWNvbnN0IHJvd1kgPSAxOCArIGluZGV4ICogNDsKCQkJdC5jZWxsQ29sb3IoaXNBY3RpdmUgPyAxMiA6IDcsIGlzQWN0aXZlID8gMzQgOiAyMiwgaXNBY3RpdmUgPyAzNCA6IDI0KTsKCQkJdC5jaGFyQ29sb3IoaXNBY3RpdmUgPyAyNTUgOiA5MCwgaXNBY3RpdmUgPyAyNDAgOiAyMDAsIGlzQWN0aXZlID8gMTYwIDogMTgwKTsKCQkJdC5wcmludChgICR7bmFtZX0gYC5wYWRFbmQoNDApLCAwLCByb3dZKTsKCQl9KTsKCX0gZWxzZSB7CgkJdC5wcmludEFsaWduKCdsZWZ0JywgJ3RvcCcpOwoJCXQuY2hhckNvbG9yKDkwLCAxODAsIDE3MCk7CgkJdC5wcmludChzdGFnZXMuam9pbignID4gJyksIC1NYXRoLmZsb29yKHN0YWdlV2lkdGggLyAyKSwgY2VudGVyWSArIE1hdGguZmxvb3Ioc3RhZ2VIZWlnaHQgLyAyKSArIDEpOwoJfQp9KTsKCmxhYmVsTGF5ZXIuZHJhdygoKSA9PiB7Cgljb25zdCBsaXZlVGV4dCA9IHZpZGVvCgkJPyBgTElWRSAke3ZpZGVvLnZpZGVvRWxlbWVudC52aWRlb1dpZHRofXgke3ZpZGVvLnZpZGVvRWxlbWVudC52aWRlb0hlaWdodH1gCgkJOiAnQVdBSVRJTkcgU09VUkNFJzsKCWRyYXdMYWJlbChbCgkJWydURVhUTU9ERVZJREVPLkNSRUFUSU9OJywgWzEyMCwgMjQwLCAxODBdXSwKCQlbJy0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLScsIFs3MCwgMTAwLCAxNDBdXSwKCQlbJ0NPTkNFUFQ6IFVSTCBUTyBEUkFXQUJMRSBTT1VSQ0UnLCBbMTQwLCAyMTAsIDI1NV1dLAoJCVsnbG9hZFZpZGVvKCkgYnVpbGRzIHRoZSBlbGVtZW50LicsIFsxNDAsIDE2MCwgMTkwXV0sCgkJWydJdCB1cGxvYWRzIHRoZSBmcmFtZXMgYXMgYSB0ZXh0dXJlLicsIFsxNDAsIDE2MCwgMTkwXV0sCgkJWyd0LmltYWdlKCkgZHJhd3MgaXQgYWZ0ZXIgcGxheSgpLicsIFsxNDAsIDE2MCwgMTkwXV0sCgkJWyctLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0nLCBbNzAsIDEwMCwgMTQwXV0sCgkJW2xpdmVUZXh0LCBbMTQwLCAyNTUsIDIwMF1dLAoJXSk7Cn0pOwoKdC53aW5kb3dSZXNpemVkKCgpID0-IHsKCXQucmVzaXplQ2FudmFzKHdpbmRvdy5pbm5lcldpZHRoLCB3aW5kb3cuaW5uZXJIZWlnaHQpOwoJY29uc3QgZm9udFNpemUgPSB3aW5kb3cuaW5uZXJXaWR0aCA8IDcwMCA_IDggOiAxNjsKCXQuZm9udFNpemUoZm9udFNpemUpOwoJZm9yIChjb25zdCBsYXllciBvZiB0LmxheWVycy5hbGwpIGxheWVyLmZvbnRTaXplKGZvbnRTaXplKTsKfSk7" />

## Extends

- [`TextmodeTexture`](TextmodeTexture.md)

## Character & color mapping

| Method | Description |
| ------ | ------ |
| [background](TextmodeVideo/methods/background.md) | Set the background color used for transparent pixels. |
| [cellColor](TextmodeVideo/methods/cellColor.md) | Set the cell color used when [cellColorMode](TextmodeSource/methods/cellColorMode.md) is `'fixed'`. |
| [cellColorMode](TextmodeVideo/methods/cellColorMode.md) | Set whether cell color is sampled from the source or fixed. |
| [characters](TextmodeVideo/methods/characters.md) | Set the characters used for brightness mapping. |
| [charColor](TextmodeVideo/methods/charColor.md) | Set the character color used when [charColorMode](TextmodeSource/methods/charColorMode.md) is `'fixed'`. |
| [charColorMode](TextmodeVideo/methods/charColorMode.md) | Set whether character color is sampled from the source or fixed. |

## Conversion

| Method | Description |
| ------ | ------ |
| [brightnessRange](TextmodeVideo/methods/brightnessRange.md) | Capture only source pixels whose brightness is inside the inclusive byte range. |
| [clearConversions](TextmodeVideo/methods/clearConversions.md) | Clear this source's conversion stack and return to single-mode conversion. |
| [conversionMode](TextmodeVideo/methods/conversionMode.md) | Select the conversion mode for this source. |
| [conversions](TextmodeVideo/methods/conversions.md) | Set an ordered conversion stack for this source. |

## Other

| Accessor | Description |
| ------ | ------ |
| [source](TextmodeVideo/accessors/source.md) | Source element this texture captures. |

## Playback

Start, pause, stop, seek, loop, and adjust the speed or volume.

| Method | Description |
| ------ | ------ |
| [loop](TextmodeVideo/methods/loop.md) | Set whether the video loops. |
| [pause](TextmodeVideo/methods/pause.md) | Pause video playback. |
| [play](TextmodeVideo/methods/play.md) | Start video playback. |
| [speed](TextmodeVideo/methods/speed.md) | Set playback speed. |
| [stop](TextmodeVideo/methods/stop.md) | Stop the video and seek to the beginning. |
| [time](TextmodeVideo/methods/time.md) | Seek to a playback time. |
| [volume](TextmodeVideo/methods/volume.md) | Set playback volume. |

## Playback state

Read the underlying video element and its current timing state.

| Accessor | Description |
| ------ | ------ |
| [currentTime](TextmodeVideo/accessors/currentTime.md) | Current playback time in seconds. |
| [duration](TextmodeVideo/accessors/duration.md) | Total video duration in seconds. |
| [isPlaying](TextmodeVideo/accessors/isPlaying.md) | Whether the video is currently playing. |
| [videoElement](TextmodeVideo/accessors/videoElement.md) | Underlying HTML video element. |

## Resource lifecycle

| Method | Description |
| ------ | ------ |
| [dispose](TextmodeVideo/methods/dispose.md) | Dispose the video source and release the backing media element. |

## Source dimensions

| Accessor | Description |
| ------ | ------ |
| [height](TextmodeVideo/accessors/height.md) | Ideal draw height in grid cells. |
| [originalHeight](TextmodeVideo/accessors/originalHeight.md) | Original source height in pixels. |
| [originalWidth](TextmodeVideo/accessors/originalWidth.md) | Original source width in pixels. |
| [texture](TextmodeVideo/accessors/texture.md) | WebGL texture backing this source. |
| [width](TextmodeVideo/accessors/width.md) | Ideal draw width in grid cells. |

## Source transforms

| Method | Description |
| ------ | ------ |
| [charRotation](TextmodeVideo/methods/charRotation.md) | Rotate generated characters. |
| [flipX](TextmodeVideo/methods/flipX.md) | Flip the source horizontally. |
| [flipY](TextmodeVideo/methods/flipY.md) | Flip the source vertically. |
| [invert](TextmodeVideo/methods/invert.md) | Enable or disable source color inversion. |
