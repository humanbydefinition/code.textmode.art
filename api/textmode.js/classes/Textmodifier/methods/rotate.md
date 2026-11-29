---
layout: doc
editLink: false
title: rotate
description: Set rotation for subsequent shape drawing.
category: Methods
api: true
owner: Textmodifier
kind: Method
lastModified: 2026-11-28
---

[textmode.js](../../../index.md) / [Textmodifier](../../Textmodifier.md) / rotate

# Method: rotate()

## Call Signature

```ts
rotate(): void;
```

Set rotation for subsequent shape drawing.

All geometries rotate around the center of the shape.

### Returns

`void`

### Example

<TextmodeApiSandbox profile="textmode.js" language="javascript" title="rotate" encoded-code="Y29uc3QgZm9udFNpemUgPSB3aW5kb3cuaW5uZXJXaWR0aCA8IDcwMCA_IDggOiAxNjsKY29uc3QgdCA9IHRleHRtb2RlLmNyZWF0ZSh7IHdpZHRoOiB3aW5kb3cuaW5uZXJXaWR0aCwgaGVpZ2h0OiB3aW5kb3cuaW5uZXJIZWlnaHQsIGZvbnRTaXplIH0pOwpjb25zdCBsYWJlbExheWVyID0gdC5sYXllcnMuYWRkKHsgZm9udFNpemUgfSk7CgovLyBEZW5zZXIgZ2x5cGhzIG1hcmsgaGlnaGVyIHZhbHVlcyBpbiB0aGUgd2F2ZSBmaWVsZC4KY29uc3QgUkFNUCA9ICcgLjotPSsqIyVAJzsKCmZ1bmN0aW9uIGRyYXdMYWJlbChyb3dzKSB7Cgljb25zdCBsZWZ0ID0gLU1hdGguZmxvb3IoKGxhYmVsTGF5ZXIuZ3JpZC5jb2xzIC0gMSkgLyAyKTsKCWNvbnN0IHRvcCA9IC1NYXRoLmZsb29yKGxhYmVsTGF5ZXIuZ3JpZC5yb3dzIC8gMik7Cgljb25zdCB3aWR0aCA9IE1hdGgubWF4KC4uLnJvd3MubWFwKChbdGV4dF0pID0-IFsuLi50ZXh0XS5sZW5ndGgpKSArIDI7Cgl0LmNsZWFyKCk7Cgl0LnByaW50QWxpZ24oJ2xlZnQnLCAndG9wJyk7Cgl0LmNlbGxDb2xvcig2LCAxMCwgMjIpOwoJdC5wdXNoKCk7Cgl0LnRyYW5zbGF0ZShsZWZ0ICsgMiArICh3aWR0aCAtIDEpIC8gMiwgdG9wICsgMiArIChyb3dzLmxlbmd0aCArIDEpIC8gMik7Cgl0LnJlY3Qod2lkdGgsIHJvd3MubGVuZ3RoICsgMik7Cgl0LnBvcCgpOwoJcm93cy5mb3JFYWNoKChbdGV4dCwgY29sb3JdLCByb3dJbmRleCkgPT4gewoJCXQuY2hhckNvbG9yKGNvbG9yWzBdLCBjb2xvclsxXSwgY29sb3JbMl0pOwoJCXQucHJpbnQodGV4dCwgbGVmdCArIDMsIHRvcCArIDMgKyByb3dJbmRleCk7Cgl9KTsKfQoKbGV0IHJvdGF0aW9uRGVncmVlcyA9IDA7CmxldCBmaWVsZENlbGxzID0gMDsKCnQuZHJhdygoKSA9PiB7Cgl0LmJhY2tncm91bmQoNiwgOCwgMjApOwoJY29uc3QgdGltZSA9IHQuZnJhbWVDb3VudCAqIDAuMDM7Cglyb3RhdGlvbkRlZ3JlZXMgPSBNYXRoLnNpbih0aW1lKSAqIDE2OwoJY29uc3QgaGFsZkNvbHMgPSBNYXRoLmZsb29yKHQuZ3JpZC5jb2xzIC8gMik7Cgljb25zdCBoYWxmUm93cyA9IE1hdGguZmxvb3IodC5ncmlkLnJvd3MgLyAyKTsKCWZpZWxkQ2VsbHMgPSAoaGFsZkNvbHMgKiAyICsgMSkgKiAoaGFsZlJvd3MgKiAyICsgMSk7CgoJLy8gT25lIHJvdGF0ZWQgY29vcmRpbmF0ZSBzcGFjZSBob2xkcyB0aGUgd2hvbGUgZmllbGQgYmVsb3cuCgl0LnB1c2goKTsKCXQucm90YXRlKHJvdGF0aW9uRGVncmVlcyk7Cglmb3IgKGxldCB5ID0gLWhhbGZSb3dzOyB5IDw9IGhhbGZSb3dzOyB5KyspIHsKCQlmb3IgKGxldCB4ID0gLWhhbGZDb2xzOyB4IDw9IGhhbGZDb2xzOyB4KyspIHsKCQkJY29uc3QgZGlzdGFuY2UgPSBNYXRoLmh5cG90KHgsIHkpOwoJCQljb25zdCBhbmdsZSA9IE1hdGguYXRhbjIoeSwgeCk7CgkJCS8vIFR3byBjcm9zc2luZyB3YXZlcyBtYWtlIHRoZSBtb2lyZSBiYW5kcy4KCQkJY29uc3Qgd2F2ZSA9IE1hdGguc2luKGRpc3RhbmNlICogMC4yNSAtIHRpbWUgKiAyKSAqIE1hdGguY29zKGFuZ2xlICogNiArIHRpbWUpOwoJCQljb25zdCBsZXZlbCA9ICh3YXZlICsgMSkgLyAyOwoJCQl0LmNoYXJDb2xvcihNYXRoLmZsb29yKDgwICsgbGV2ZWwgKiAxNzUpLCBNYXRoLmZsb29yKDE4MCArIGxldmVsICogNzUpLCBNYXRoLmZsb29yKDI1NSAtIGxldmVsICogMTAwKSk7CgkJCXQuY2VsbENvbG9yKE1hdGguZmxvb3IoNiArIGxldmVsICogMTIpLCBNYXRoLmZsb29yKDEyICsgbGV2ZWwgKiAxNCksIE1hdGguZmxvb3IoMjggKyBsZXZlbCAqIDE4KSk7CgkJCXQucHJpbnQoUkFNUFtNYXRoLmZsb29yKGxldmVsICogKFJBTVAubGVuZ3RoIC0gMSkpXSwgeCwgeSk7CgkJfQoJfQoJdC5wb3AoKTsKfSk7CgpsYWJlbExheWVyLmRyYXcoKCkgPT4gewoJZHJhd0xhYmVsKFsKCQlbJ1RFWFRNT0RJRklFUi5ST1RBVEUnLCBbMTIwLCAyNDAsIDE4MF1dLAoJCVsnLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tJywgWzcwLCAxMDAsIDE0MF1dLAoJCVsnQ09OQ0VQVDogUk9UQVRFIFRIRSBDT09SRElOQVRFIFNQQUNFJywgWzE0MCwgMjEwLCAyNTVdXSwKCQlbJ3JvdGF0ZSgpIHR1cm5zIGV2ZXJ5dGhpbmcgZHJhd24gYWZ0ZXInLCBbMTQwLCAxNjAsIDE5MF1dLAoJCVsnaXQgYXJvdW5kIHRoZSAyRCBwbGFuZSBvcmlnaW4uJywgWzE0MCwgMTYwLCAxOTBdXSwKCQlbJy0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLScsIFs3MCwgMTAwLCAxNDBdXSwKCQlbYFJPVEFUSU9OOiAke3JvdGF0aW9uRGVncmVlcy50b0ZpeGVkKDEpfSBERUdgLCBbMTQwLCAyNTUsIDIwMF1dLAoJCVtgRklFTEQgQ0VMTFM6ICR7ZmllbGRDZWxsc31gLCBbMTQwLCAyNTUsIDIwMF1dLAoJXSk7Cn0pOwoKdC53aW5kb3dSZXNpemVkKCgpID0-IHsKCXQucmVzaXplQ2FudmFzKHdpbmRvdy5pbm5lcldpZHRoLCB3aW5kb3cuaW5uZXJIZWlnaHQpOwoJY29uc3QgbmV4dFNpemUgPSB3aW5kb3cuaW5uZXJXaWR0aCA8IDcwMCA_IDggOiAxNjsKCXQuZm9udFNpemUobmV4dFNpemUpOwoJZm9yIChjb25zdCBsYXllciBvZiB0LmxheWVycy5hbGwpIGxheWVyLmZvbnRTaXplKG5leHRTaXplKTsKfSk7" />

## Call Signature

```ts
rotate(angle): void;
```

### Parameters

| Parameter | Type |
| ------ | ------ |
| `angle` | `number` |

### Returns

`void`

## Call Signature

```ts
rotate(angle, axis): void;
```

### Parameters

| Parameter | Type |
| ------ | ------ |
| `angle` | `number` |
| `axis` | \| \[`number`, `number`, `number`\] \| \{ `x`: `number`; `y`: `number`; `z`: `number`; \} |

### Returns

`void`

## Call Signature

```ts
rotate(
   degreesX?, 
   degreesY?, 
   degreesZ?
): void;
```

### Parameters

| Parameter | Type |
| ------ | ------ |
| `degreesX?` | `number` |
| `degreesY?` | `number` |
| `degreesZ?` | `number` |

### Returns

`void`
