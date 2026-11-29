---
layout: doc
editLink: false
title: TextmodeExportAPI
description: Runtime export helpers that ExportPlugin attaches to the Textmodifier instance.
category: Interfaces
api: true
kind: Interface
ecosystem: textmode.js
lastModified: 2026-11-28
isInterface: true
---

[textmode.export.js](../index.md) / TextmodeExportAPI

# Interface: TextmodeExportAPI

Runtime export helpers that `ExportPlugin` attaches to the `Textmodifier` instance.

## Example

<TextmodeApiSandbox profile="textmode.export.js" language="javascript" title="TextmodeExportAPI" encoded-code="Y29uc3Qgc2l6ZSA9IHdpbmRvdy5pbm5lcldpZHRoIDwgNzAwID8gOCA6IDE2Owpjb25zdCB0ID0gdGV4dG1vZGUuY3JlYXRlKHsKCXdpZHRoOiB3aW5kb3cuaW5uZXJXaWR0aCwKCWhlaWdodDogd2luZG93LmlubmVySGVpZ2h0LAoJZm9udFNpemU6IHNpemUsCglwbHVnaW5zOiBbRXhwb3J0UGx1Z2luXSwKfSk7CmNvbnN0IGdsb3dMYXllciA9IHQubGF5ZXJzLmFkZCh7IGZvbnRTaXplOiBzaXplLCBibGVuZE1vZGU6IHQuQkxFTkRfU0NSRUVOIH0pOwpjb25zdCBub3RlTGF5ZXIgPSB0LmxheWVycy5hZGQoeyBmb250U2l6ZTogc2l6ZSwgYmxlbmRNb2RlOiB0LkJMRU5EX0FERElUSVZFIH0pOwpjb25zdCBsYWJlbExheWVyID0gdC5sYXllcnMuYWRkKHsgZm9udFNpemU6IHNpemUgfSk7CnQuZXhwb3J0T3ZlcmxheS5oaWRlKCk7CmNvbnN0IHRhcmdldHMgPSBbCgl7IG5hbWU6ICdOT1RFJywgbGF5ZXI6IG5vdGVMYXllciwgeTogLTEgfSwKCXsgbmFtZTogJ0dMT1cnLCBsYXllcjogZ2xvd0xheWVyLCB5OiA2IH0sCgl7IG5hbWU6ICdCQVNFJywgbGF5ZXI6IHQubGF5ZXJzLmJhc2UsIHk6IDEzIH0sCl07CmxldCByZXBvcnQgPSB7IG5hbWU6ICdCQVNFJywgZ2x5cGhzOiAwIH07CmZ1bmN0aW9uIGRyYXdCYW5kKGNlbnRlciwgY29sb3IpIHsKCWNvbnN0IGhhbGZDb2xzID0gTWF0aC5mbG9vcih0LmdyaWQuY29scyAvIDIpOwoJY29uc3QgdGltZSA9IHQuZnJhbWVDb3VudCAqIDAuMDM7Cglmb3IgKGxldCB4ID0gLWhhbGZDb2xzICsgMjsgeCA8PSBoYWxmQ29scyAtIDI7IHgrKykgewoJCWNvbnN0IHkgPSBjZW50ZXIgKyBNYXRoLnJvdW5kKE1hdGguc2luKHggKiAwLjEyICsgdGltZSArIGNlbnRlcikgKiAyKTsKCQlmb3IgKGxldCBkID0gMDsgZCA8IDM7IGQrKykgewoJCQl0LmNoYXJDb2xvcihjb2xvclswXSAtIGQgKiAyMCwgY29sb3JbMV0gLSBkICogMjUsIGNvbG9yWzJdIC0gZCAqIDIwKTsKCQkJdC5wcmludChkID09PSAwID8gJyMnIDogZCA9PT0gMSA_ICc9JyA6ICcuJywgeCwgeSArIGQpOwoJCX0KCX0KfQpmdW5jdGlvbiBkcmF3TGFiZWwocm93cykgewoJY29uc3QgbGVmdCA9IC1NYXRoLmZsb29yKChsYWJlbExheWVyLmdyaWQuY29scyAtIDEpIC8gMikgKyAyOwoJY29uc3QgdG9wID0gLU1hdGguZmxvb3IobGFiZWxMYXllci5ncmlkLnJvd3MgLyAyKSArIDI7Cgljb25zdCB3aWR0aCA9IE1hdGgubWF4KC4uLnJvd3MubWFwKChbdGV4dF0pID0-IHRleHQubGVuZ3RoKSkgKyAyOwoJdC5wcmludEFsaWduKCdsZWZ0JywgJ3RvcCcpOwoJdC5wdXNoKCk7Cgl0LmNlbGxDb2xvcig2LCAxMCwgMjIpOwoJdC5jaGFyQ29sb3IoNiwgMTAsIDIyKTsKCWZvciAobGV0IHJvdyA9IDA7IHJvdyA8IHJvd3MubGVuZ3RoICsgMjsgcm93KyspIHsKCQl0LnByaW50KCcjJy5yZXBlYXQod2lkdGgpLCBsZWZ0LCB0b3AgKyByb3cpOwoJfQoJcm93cy5mb3JFYWNoKChbdGV4dCwgY29sb3JdLCBpbmRleCkgPT4gewoJCXQuY2hhckNvbG9yKC4uLmNvbG9yKTsKCQl0LnByaW50KHRleHQsIGxlZnQgKyAxLCB0b3AgKyAxICsgaW5kZXgpOwoJfSk7Cgl0LnBvcCgpOwp9CnQuZHJhdygoKSA9PiB7Cgl0LmJhY2tncm91bmQoNSwgOCwgMTUpOwoJdC5wcmludEFsaWduKCdsZWZ0JywgJ3RvcCcpOwoJY29uc3QgaGFsZkNvbHMgPSBNYXRoLmZsb29yKHQuZ3JpZC5jb2xzIC8gMiksCgkJaGFsZlJvd3MgPSBNYXRoLmZsb29yKHQuZ3JpZC5yb3dzIC8gMik7Cglmb3IgKGxldCB5ID0gLWhhbGZSb3dzOyB5IDw9IGhhbGZSb3dzOyB5KyspIHsKCQlmb3IgKGxldCB4ID0gLWhhbGZDb2xzOyB4IDw9IGhhbGZDb2xzOyB4KyspIHsKCQkJY29uc3QgdmFsdWUgPSBNYXRoLnNpbih4ICogMC4wOCArIHkgKiAwLjA2ICsgdC5mcmFtZUNvdW50ICogMC4wMikgKiAwLjUgKyAwLjU7CgkJCWlmICh2YWx1ZSA8IDAuNTIpIGNvbnRpbnVlOwoJCQl0LmNoYXJDb2xvcigxNCArIHZhbHVlICogMTgsIDI4ICsgdmFsdWUgKiAyNCwgNTIgKyB2YWx1ZSAqIDI0KTsKCQkJdC5wcmludCh2YWx1ZSA-IDAuNzggPyAnKycgOiAnLicsIHgsIHkpOwoJCX0KCX0KCWRyYXdCYW5kKDEzLCBbMTIwLCAxODAsIDIzMF0pOwp9KTsKZ2xvd0xheWVyLmRyYXcoKCkgPT4gewoJdC5jbGVhcigpOwoJZHJhd0JhbmQoNiwgWzI1NSwgMTkwLCA4MF0pOwp9KTsKbm90ZUxheWVyLmRyYXcoKCkgPT4gewoJdC5jbGVhcigpOwoJZHJhd0JhbmQoLTEsIFsxMjAsIDI0MCwgMTgwXSk7Cn0pOwpmdW5jdGlvbiBnZXN0dXJlKHgsIHkpIHsKCWNvbnN0IHRhcmdldCA9IHRhcmdldHMuZmluZCgoaXRlbSkgPT4gTWF0aC5hYnMoeSAtIGl0ZW0ueSkgPD0gMik7CglpZiAoIXRhcmdldCkgcmV0dXJuOwoJY29uc3QgdGV4dCA9IHQudG9TdHJpbmcoeyBsYXllcjogdGFyZ2V0LmxheWVyIH0pOwoJcmVwb3J0ID0geyBuYW1lOiB0YXJnZXQubmFtZSwgZ2x5cGhzOiB0ZXh0LnJlcGxhY2UoL1xzL2csICcnKS5sZW5ndGggfTsKCXQuc2F2ZVN0cmluZ3MoeyBmaWxlbmFtZTogYGxheWVyLSR7dGFyZ2V0Lm5hbWUudG9Mb3dlckNhc2UoKX1gLCBsYXllcjogdGFyZ2V0LmxheWVyIH0pOwp9CnQubW91c2VQcmVzc2VkKCh7IHBvc2l0aW9uIH0pID0-IGdlc3R1cmUocG9zaXRpb24ueCwgcG9zaXRpb24ueSkpOwp0LnRvdWNoU3RhcnRlZCgoeyB0b3VjaCB9KSA9PiBnZXN0dXJlKHRvdWNoLngsIHRvdWNoLnkpKTsKbGFiZWxMYXllci5kcmF3KCgpID0-IHsKCXQuY2xlYXIoKTsKCWRyYXdMYWJlbChbCgkJWydFWFBPUlRQTFVHSU4uTEFZRVJUQVJHRVRTJywgWzEyMCwgMjQwLCAxODBdXSwKCQlbJy0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLScsIFs3MCwgMTAwLCAxNDBdXSwKCQlbJ0NPTkNFUFQ6IExBWUVSIERBVEEgRVhQT1JUJywgWzE0MCwgMjEwLCAyNTVdXSwKCQlbJ1RvcCB0byBib3R0b206IE5PVEUsIEdMT1csIEJBU0UuJywgWzE0MCwgMTYwLCAxOTBdXSwKCQlbJ0NMSUNLIEEgUklCQk9OIFRPIFNBVkUgVFhUJywgWzI1NSwgMjAwLCA4MF1dLAoJCVtgVEFSR0VUOiAke3JlcG9ydC5uYW1lfSAvICR7cmVwb3J0LmdseXBoc30gR0xZUEhTYCwgWzE0MCwgMjU1LCAyMDBdXSwKCV0pOwp9KTsKdC53aW5kb3dSZXNpemVkKCgpID0-IHsKCXQucmVzaXplQ2FudmFzKHdpbmRvdy5pbm5lcldpZHRoLCB3aW5kb3cuaW5uZXJIZWlnaHQpOwoJY29uc3QgbmV4dFNpemUgPSB3aW5kb3cuaW5uZXJXaWR0aCA8IDcwMCA_IDggOiAxNjsKCXQuZm9udFNpemUobmV4dFNpemUpOwoJZm9yIChjb25zdCBsYXllciBvZiB0LmxheWVycy5hbGwpIGxheWVyLmZvbnRTaXplKG5leHRTaXplKTsKfSk7" />

## Canvas capture

| Method | Description |
| ------ | ------ |
| [copyCanvas](TextmodeExportAPI/methods/copyCanvas.md) | Copies the current canvas to the user's clipboard as an image. |
| [saveCanvas](TextmodeExportAPI/methods/saveCanvas.md) | Saves the current canvas content to an image file *(`'png'` by default)*. |
| [toImageBlob](TextmodeExportAPI/methods/toImageBlob.md) | Generates the current canvas as an image blob without downloading it. |

## GIF export

| Method | Description |
| ------ | ------ |
| [saveGIF](TextmodeExportAPI/methods/saveGIF.md) | Records an animated GIF and saves it to disk. |
| [toGIFBlob](TextmodeExportAPI/methods/toGIFBlob.md) | Generates an animated GIF blob without downloading it. |

## Video export

| Method | Description |
| ------ | ------ |
| [saveVideo](TextmodeExportAPI/methods/saveVideo.md) | Captures a video and saves it to disk *(`'mp4'` by default)*. |
| [toVideoBlob](TextmodeExportAPI/methods/toVideoBlob.md) | Generates an in-memory video blob without downloading it. |

## Layer data export

| Method | Description |
| ------ | ------ |
| [saveStrings](TextmodeExportAPI/methods/saveStrings.md) | Downloads the selected layer's text content as a plain-text file. |
| [saveSVG](TextmodeExportAPI/methods/saveSVG.md) | Downloads the selected layer as an SVG file. |
| [toString](TextmodeExportAPI/methods/toString.md) | Produces the selected layer's text content as a string. |
| [toSVG](TextmodeExportAPI/methods/toSVG.md) | Generates SVG markup for the selected layer. |

## JSON document data

| Method | Description |
| ------ | ------ |
| [saveJSON](TextmodeExportAPI/methods/saveJSON.md) | Downloads the full layer stack as a v4 JSON document by default. |
| [toJSON](TextmodeExportAPI/methods/toJSON.md) | Produces a v4 document with a nonempty frames array. The full layer stack is included by default. Selected layers retain their visibility, opacity, blending, and transforms. |
| [toJSONString](TextmodeExportAPI/methods/toJSONString.md) | Produces the full layer stack as a v4 JSON document string by default. |

## JSON frame-sequence export

| Method | Description |
| ------ | ------ |
| [saveJSONSequence](TextmodeExportAPI/methods/saveJSONSequence.md) | Capture and download a fixed-rate JSON sequence. |
| [toJSONSequenceBlob](TextmodeExportAPI/methods/toJSONSequenceBlob.md) | Capture a fixed-rate sequence as one JSON blob. |

## ZIP frame-sequence export

| Method | Description |
| ------ | ------ |
| [saveZip](TextmodeExportAPI/methods/saveZip.md) | Captures and downloads a deterministic frame sequence as a ZIP archive. |
| [toZipBlob](TextmodeExportAPI/methods/toZipBlob.md) | Captures a deterministic frame sequence as an in-memory ZIP archive without downloading it. |

## Overlay

### exportOverlay

```ts
exportOverlay: ExportOverlayController;
```

Controller for managing the export overlay UI visibility at runtime.

