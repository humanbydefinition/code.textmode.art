---
layout: doc
editLink: false
title: TextmodeImage
description: Image source for textmode rendering.
category: Classes
api: true
namespace: media
kind: Class
lastModified: 2026-11-28
hasConstructor: false
---

[textmode.js](../../../index.md) / [media](../index.md) / TextmodeImage

# Class: TextmodeImage

Image source for textmode rendering.

Create one with [Textmodifier.loadImage](../../../classes/Textmodifier/methods/loadImage.md), draw it with [Textmodifier.image](../../../classes/Textmodifier/methods/image.md),
and configure conversion through inherited chainable methods.

## Example

<TextmodeApiSandbox profile="textmode.js" language="javascript" title="TextmodeImage" encoded-code="Y29uc3QgdCA9IHRleHRtb2RlLmNyZWF0ZSh7Cgl3aWR0aDogd2luZG93LmlubmVyV2lkdGgsCgloZWlnaHQ6IHdpbmRvdy5pbm5lckhlaWdodCwKCWZvbnRTaXplOiB3aW5kb3cuaW5uZXJXaWR0aCA8IDcwMCA_IDggOiAxNiwKfSk7CmNvbnN0IGxhYmVsTGF5ZXIgPSB0LmxheWVycy5hZGQoeyBmb250U2l6ZTogd2luZG93LmlubmVyV2lkdGggPCA3MDAgPyA4IDogMTYgfSk7CmNvbnN0IHBsYW5ldCA9IHsgaW1hZ2U6IG51bGwsIHdpZHRoOiAwLCBoZWlnaHQ6IDAgfTsKCi8vIFN0cm9rZSBvbmUgaGFsZiBvZiB0aGUgcmluZzsgdGhlIGhhbHZlcyBzaXQgYmVoaW5kIGFuZCBpbiBmcm9udCBvZiB0aGUgcGxhbmV0LgpmdW5jdGlvbiBzdHJva2VSaW5nKGNvbnRleHQsIGNvbG9yLCBsaW5lV2lkdGgsIHN0YXJ0QW5nbGUpIHsKCWNvbnRleHQuc3Ryb2tlU3R5bGUgPSBjb2xvcjsKCWNvbnRleHQubGluZVdpZHRoID0gbGluZVdpZHRoOwoJY29udGV4dC5iZWdpblBhdGgoKTsKCWNvbnRleHQuZWxsaXBzZSg2MCwgNDAsIDQ2LCAxNCwgLTAuMzIsIHN0YXJ0QW5nbGUsIHN0YXJ0QW5nbGUgKyBNYXRoLlBJKTsKCWNvbnRleHQuc3Ryb2tlKCk7Cn0KCnQuc2V0dXAoYXN5bmMgKCkgPT4gewoJY29uc3QgY2FudmFzID0gT2JqZWN0LmFzc2lnbihkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdjYW52YXMnKSwgeyB3aWR0aDogMTIwLCBoZWlnaHQ6IDgwIH0pOwoJY29uc3QgY29udGV4dCA9IGNhbnZhcy5nZXRDb250ZXh0KCcyZCcpOwoJY29udGV4dC5maWxsU3R5bGUgPSAnIzA1MGExOCc7Cgljb250ZXh0LmZpbGxSZWN0KDAsIDAsIGNhbnZhcy53aWR0aCwgY2FudmFzLmhlaWdodCk7CgoJc3Ryb2tlUmluZyhjb250ZXh0LCAnIzZjZTZmZicsIDQsIE1hdGguUEkpOwoJY29uc3QgZ2xvdyA9IGNvbnRleHQuY3JlYXRlUmFkaWFsR3JhZGllbnQoNTEsIDMwLCAzLCA2MCwgNDAsIDIzKTsKCWdsb3cuYWRkQ29sb3JTdG9wKDAsICcjZmZmNGI4Jyk7CglnbG93LmFkZENvbG9yU3RvcCgwLjUsICcjZjI5YTRiJyk7CglnbG93LmFkZENvbG9yU3RvcCgxLCAnIzMxMWE0ZicpOwoJY29udGV4dC5maWxsU3R5bGUgPSBnbG93OwoJY29udGV4dC5iZWdpblBhdGgoKTsKCWNvbnRleHQuYXJjKDYwLCA0MCwgMjIsIDAsIE1hdGguUEkgKiAyKTsKCWNvbnRleHQuZmlsbCgpOwoKCXN0cm9rZVJpbmcoY29udGV4dCwgJyNmZmU1OTQnLCA1LCAwKTsKCXBsYW5ldC5pbWFnZSA9IGF3YWl0IHQubG9hZEltYWdlKGNhbnZhcy50b0RhdGFVUkwoKSk7CglwbGFuZXQuaW1hZ2UuY2hhcmFjdGVycygnIC46LT0rKiMlQCcpLmNlbGxDb2xvck1vZGUoJ3NhbXBsZWQnKTsKfSk7CgpmdW5jdGlvbiBkcmF3TGFiZWwocm93cykgewoJY29uc3QgW2xlZnQsIHRvcF0gPSBbLU1hdGguZmxvb3IoKGxhYmVsTGF5ZXIuZ3JpZC5jb2xzIC0gMSkgLyAyKSwgLU1hdGguZmxvb3IobGFiZWxMYXllci5ncmlkLnJvd3MgLyAyKV07Cgljb25zdCB3aWR0aCA9IE1hdGgubWF4KC4uLnJvd3MubWFwKChbdGV4dF0pID0-IFsuLi50ZXh0XS5sZW5ndGgpKSArIDI7Cgl0LmNsZWFyKCk7Cgl0LnByaW50QWxpZ24oJ2xlZnQnLCAndG9wJyk7Cgl0LnB1c2goKTsKCXQudHJhbnNsYXRlKGxlZnQgKyAyICsgKHdpZHRoIC0gMSkgLyAyLCB0b3AgKyAyICsgKHJvd3MubGVuZ3RoICsgMSkgLyAyKTsKCXQuY2VsbENvbG9yKDYsIDEwLCAyMik7Cgl0LnJlY3Qod2lkdGgsIHJvd3MubGVuZ3RoICsgMik7Cgl0LnJlc2V0TWF0cml4KCk7Cglyb3dzLmZvckVhY2goKFt0ZXh0LCBjb2xvcl0sIHJvd0luZGV4KSA9PiB7CgkJdC5jaGFyQ29sb3IoY29sb3JbMF0sIGNvbG9yWzFdLCBjb2xvclsyXSk7CgkJdC5wcmludCh0ZXh0LCBsZWZ0ICsgMywgdG9wICsgMyArIHJvd0luZGV4KTsKCX0pOwoJdC5wb3AoKTsKfQoKdC5kcmF3KCgpID0-IHsKCXQuYmFja2dyb3VuZCg1LCAxMCwgMjIpOwoJY29uc3QgZml0SGVpZ2h0ID0gTWF0aC5taW4odC5ncmlkLnJvd3MgLSAxNiwgKHQuZ3JpZC5jb2xzIC0gMTQpIC8gMS42KTsKCXBsYW5ldC5oZWlnaHQgPSBNYXRoLm1heCg4LCBNYXRoLnJvdW5kKGZpdEhlaWdodCAqICgxICsgTWF0aC5zaW4odC5zZWNzICogMi4yKSAqIDAuMDgpKSk7CglwbGFuZXQud2lkdGggPSBNYXRoLnJvdW5kKHBsYW5ldC5oZWlnaHQgKiAxLjYpOwoJY29uc3QgaGFsZldpZHRoID0gTWF0aC5mbG9vcihwbGFuZXQud2lkdGggLyAyKSArIDI7Cgljb25zdCBoYWxmSGVpZ2h0ID0gTWF0aC5mbG9vcihwbGFuZXQuaGVpZ2h0IC8gMikgKyAxOwoJdC5wdXNoKCk7Cgl0LnRyYW5zbGF0ZSgwLCA1KTsgLy8ga2VlcCB0aGUgcGxhbmV0IGJlbG93IHRoZSBsYWJlbCBwYW5lbAoJaWYgKHBsYW5ldC5pbWFnZSkgdC5pbWFnZShwbGFuZXQuaW1hZ2UsIHBsYW5ldC53aWR0aCwgcGxhbmV0LmhlaWdodCk7Cgl0LnBvcCgpOwoKCS8vIENvcm5lciBjYXBzIGZyYW1lIHRoZSBwbGFuZXQ7IHRoZSBzbGlkaW5nIGFycm93cyByZWFkIGFzIGEgc2NhbiBiZWFtLgoJY29uc3QgY2FwID0gYCstLSR7JyAnLnJlcGVhdChwbGFuZXQud2lkdGggLSAyKX0tLStgOwoJY29uc3QgYmVhbVkgPSA1ICsgTWF0aC5yb3VuZChNYXRoLnNpbih0LnNlY3MgKiAyLjYpICogKGhhbGZIZWlnaHQgLSAxKSk7Cgl0LmNlbGxDb2xvcig1LCAxMCwgMjIpOwoJdC5wcmludEFsaWduKCdjZW50ZXInLCAnbWlkZGxlJyk7Cgl0LmNoYXJDb2xvcigxMDAsIDIyNSwgMjU1KTsKCWZvciAoY29uc3QgeSBvZiBbNSAtIGhhbGZIZWlnaHQsIDUgKyBoYWxmSGVpZ2h0XSkgdC5wcmludChjYXAsIDAsIHkpOwoJdC5jaGFyQ29sb3IoMjU1LCAyMTAsIDEwNSk7Cgl0LnByaW50KCc-PicsIC1oYWxmV2lkdGgsIGJlYW1ZKTsKCXQucHJpbnQoJzw8JywgaGFsZldpZHRoLCBiZWFtWSk7Cn0pOwoKbGFiZWxMYXllci5kcmF3KCgpID0-IHsKCWRyYXdMYWJlbChbCgkJWydURVhUTU9ERUlNQUdFLkNSRUFUSU9OJywgWzEyMCwgMjQwLCAxODBdXSwKCQlbJy0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLScsIFs3MCwgMTAwLCAxNDBdXSwKCQlbJ0NPTkNFUFQ6IENBTlZBUyBQSVhFTFMgVE8gQ0VMTFMnLCBbMTQwLCAyMTAsIDI1NV1dLAoJCVsnbG9hZEltYWdlKGRhdGFVUkwpIGJ1aWxkcyB0aGUgaW1hZ2UuJywgWzE0MCwgMTYwLCAxOTBdXSwKCQlbYGNlbGxDb2xvck1vZGUoJ3NhbXBsZWQnKSB0aW50cyBjZWxscy5gLCBbMTQwLCAxNjAsIDE5MF1dLAoJCVtgUExBTkVUOiAke3BsYW5ldC53aWR0aH14JHtwbGFuZXQuaGVpZ2h0fSBDRUxMU2AsIFsxNDAsIDI1NSwgMjAwXV0sCgldKTsKfSk7Cgp0LndpbmRvd1Jlc2l6ZWQoKCkgPT4gewoJdC5yZXNpemVDYW52YXMod2luZG93LmlubmVyV2lkdGgsIHdpbmRvdy5pbm5lckhlaWdodCk7Cgljb25zdCBmb250U2l6ZSA9IHdpbmRvdy5pbm5lcldpZHRoIDwgNzAwID8gOCA6IDE2OwoJdC5mb250U2l6ZShmb250U2l6ZSk7Cglmb3IgKGNvbnN0IGxheWVyIG9mIHQubGF5ZXJzLmFsbCkgbGF5ZXIuZm9udFNpemUoZm9udFNpemUpOwp9KTs" />

## Extends

- [`TextmodeSource`](TextmodeSource.md)

## Character & color mapping

| Method | Description |
| ------ | ------ |
| [background](TextmodeImage/methods/background.md) | Set the background color used for transparent pixels. |
| [cellColor](TextmodeImage/methods/cellColor.md) | Set the cell color used when [cellColorMode](TextmodeSource/methods/cellColorMode.md) is `'fixed'`. |
| [cellColorMode](TextmodeImage/methods/cellColorMode.md) | Set whether cell color is sampled from the source or fixed. |
| [characters](TextmodeImage/methods/characters.md) | Set the characters used for brightness mapping. |
| [charColor](TextmodeImage/methods/charColor.md) | Set the character color used when [charColorMode](TextmodeSource/methods/charColorMode.md) is `'fixed'`. |
| [charColorMode](TextmodeImage/methods/charColorMode.md) | Set whether character color is sampled from the source or fixed. |

## Conversion

| Method | Description |
| ------ | ------ |
| [brightnessRange](TextmodeImage/methods/brightnessRange.md) | Capture only source pixels whose brightness is inside the inclusive byte range. |
| [clearConversions](TextmodeImage/methods/clearConversions.md) | Clear this source's conversion stack and return to single-mode conversion. |
| [conversionMode](TextmodeImage/methods/conversionMode.md) | Select the conversion mode for this source. |
| [conversions](TextmodeImage/methods/conversions.md) | Set an ordered conversion stack for this source. |

## Resource lifecycle

| Method | Description |
| ------ | ------ |
| [dispose](TextmodeImage/methods/dispose.md) | Dispose of the resource and free associated WebGL textures. |

## Source dimensions

| Accessor | Description |
| ------ | ------ |
| [height](TextmodeImage/accessors/height.md) | Ideal draw height in grid cells. |
| [originalHeight](TextmodeImage/accessors/originalHeight.md) | Original source height in pixels. |
| [originalWidth](TextmodeImage/accessors/originalWidth.md) | Original source width in pixels. |
| [texture](TextmodeImage/accessors/texture.md) | WebGL texture backing this source. |
| [width](TextmodeImage/accessors/width.md) | Ideal draw width in grid cells. |

## Source transforms

| Method | Description |
| ------ | ------ |
| [charRotation](TextmodeImage/methods/charRotation.md) | Rotate generated characters. |
| [flipX](TextmodeImage/methods/flipX.md) | Flip the source horizontally. |
| [flipY](TextmodeImage/methods/flipY.md) | Flip the source vertically. |
| [invert](TextmodeImage/methods/invert.md) | Enable or disable source color inversion. |
