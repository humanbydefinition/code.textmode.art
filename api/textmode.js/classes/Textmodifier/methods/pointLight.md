---
layout: doc
editLink: false
title: pointLight
description: Add a point light using RGB components and explicit XYZ position.
category: Methods
api: true
owner: Textmodifier
kind: Method
lastModified: 2026-11-28
---

[textmode.js](../../../index.md) / [Textmodifier](../../Textmodifier.md) / pointLight

# Method: pointLight()

## Call Signature

```ts
pointLight(
   v1, 
   v2, 
   v3, 
   x, 
   y, 
   z
): void;
```

Add a point light using RGB components and explicit XYZ position.

Point lights are frame-scoped and reset each layer draw callback.
Up to five point lights are supported per frame. Additional calls are ignored.

### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `v1` | `number` | Red component (0-255) |
| `v2` | `number` | Green component (0-255) |
| `v3` | `number` | Blue component (0-255) |
| `x` | `number` | World-space X position |
| `y` | `number` | World-space Y position |
| `z` | `number` | World-space Z position |

### Returns

`void`

### Example

<TextmodeApiSandbox profile="textmode.js" language="javascript" title="pointLight" encoded-code="Y29uc3QgZ2V0Rm9udFNpemUgPSAoKSA9PiAod2luZG93LmlubmVyV2lkdGggPCA3MDAgPyA4IDogMTYpOwpjb25zdCB0ID0gdGV4dG1vZGUuY3JlYXRlKHsgd2lkdGg6IHdpbmRvdy5pbm5lcldpZHRoLCBoZWlnaHQ6IHdpbmRvdy5pbm5lckhlaWdodCwgZm9udFNpemU6IGdldEZvbnRTaXplKCkgfSk7CmNvbnN0IGxhYmVsTGF5ZXIgPSB0LmxheWVycy5hZGQoeyBmb250U2l6ZTogZ2V0Rm9udFNpemUoKSB9KTsKY29uc3QgTU9ERVMgPSBbCgl7IG5hbWU6ICdPUkJJVCcsIHJnYjogWzI1NSwgMjA1LCA5NV0sIHBvczogbnVsbCB9LAoJeyBuYW1lOiAnTEVGVCcsIHJnYjogWzI1NSwgMjIwLCAxNDVdLCBwb3M6IFstMTMsIDEsIDEwXSB9LAoJeyBuYW1lOiAnUklHSFQnLCByZ2I6IFsxMzAsIDIyNSwgMjU1XSwgcG9zOiBbMTMsIDEsIDEwXSB9LAoJeyBuYW1lOiAnTE9XJywgcmdiOiBbMjU1LCAxNjUsIDg1XSwgcG9zOiBbMCwgMTEsIDExXSB9LApdOwpsZXQgbW9kZUluZGV4ID0gMDsKCmZ1bmN0aW9uIHN0ZXBNb2RlKGRlbHRhKSB7Cgltb2RlSW5kZXggPSAobW9kZUluZGV4ICsgZGVsdGEgKyBNT0RFUy5sZW5ndGgpICUgTU9ERVMubGVuZ3RoOwp9CgpmdW5jdGlvbiBkcmF3UGFydCh4LCB5LCB6LCBnbHlwaCwgZmcsIGJnLCBkcmF3Rm4pIHsKCXQucHVzaCgpOwoJdC50cmFuc2xhdGUoeCwgeSwgeik7Cgl0LmNoYXIoZ2x5cGgpOwoJdC5jaGFyQ29sb3IoLi4uZmcpOwoJdC5jZWxsQ29sb3IoLi4uYmcpOwoJZHJhd0ZuKCk7Cgl0LnBvcCgpOwp9Cgp0Lm1vdXNlQ2xpY2tlZCgoKSA9PiBzdGVwTW9kZSgxKSk7CnQua2V5UHJlc3NlZCgoZSkgPT4gewoJaWYgKGUua2V5ID09PSAnICcgfHwgZS5rZXkgPT09ICdBcnJvd1JpZ2h0Jykgc3RlcE1vZGUoMSk7CgllbHNlIGlmIChlLmtleSA9PT0gJ0Fycm93TGVmdCcpIHN0ZXBNb2RlKC0xKTsKfSk7Cgp0LmRyYXcoKCkgPT4gewoJdC5iYWNrZ3JvdW5kKDEwLCAxNCwgMjIpOwoJY29uc3QgeyBjb2xzLCByb3dzIH0gPSB0LmdyaWQ7Cgljb25zdCB1ID0gTWF0aC5taW4oY29scyAvIDUwLCByb3dzIC8gMzQpOwoJY29uc3QgZGlzdCA9IChyb3dzICogMC41KSAvIE1hdGgudGFuKCg1NCAqIE1hdGguUEkpIC8gMzYwKTsKCWNvbnN0IG1vZGUgPSBNT0RFU1ttb2RlSW5kZXhdOwoJY29uc3QgbHggPSAobW9kZS5wb3MgPyBtb2RlLnBvc1swXSA6IE1hdGguY29zKHQuc2VjcyAqIDEuMSkgKiAxMikgKiB1OwoJY29uc3QgbHkgPSAobW9kZS5wb3MgPyBtb2RlLnBvc1sxXSA6IDEgKyBNYXRoLnNpbih0LnNlY3MgKiAxLjYpICogMy41KSAqIHU7Cgljb25zdCBseiA9IChtb2RlLnBvcyA_IG1vZGUucG9zWzJdIDogTWF0aC5zaW4odC5zZWNzICogMS4xKSAqIDEwICsgMykgKiB1OwoJdC5wZXJzcGVjdGl2ZSg1NCwgMC41LCA1MDApOwoJdC5jYW1lcmEoMCwgLTEuNSAqIHUsIGRpc3QsIDAsIC0yLjIgKiB1LCAwKTsKCXQuYW1iaWVudExpZ2h0KDI0LCAzMCwgNDQpOwoJdC5wb2ludExpZ2h0KG1vZGUucmdiWzBdLCBtb2RlLnJnYlsxXSwgbW9kZS5yZ2JbMl0sIGx4LCBseSwgbHopOwoKCWRyYXdQYXJ0KDAsIDEwLjggKiB1ICsgTWF0aC5zaW4odC5zZWNzICogMS44KSAqIDAuMjUgKiB1LCAwLCAnficsIFs1NSwgMTQwLCAxOTVdLCBbMTQsIDI2LCA0NF0sICgpID0-CgkJdC5ib3goMjYgKiB1LCAwLjkgKiB1LCAxNCAqIHUpCgkpOwoJZHJhd1BhcnQoMCwgOS4yICogdSwgMCwgJyMnLCBbMTI1LCAxMzgsIDE1Nl0sIFsyNCwgMzAsIDQyXSwgKCkgPT4gdC5ib3goMTUgKiB1LCAzLjIgKiB1LCAxMCAqIHUpKTsKCWRyYXdQYXJ0KC02LjUgKiB1LCA5LjggKiB1LCAyICogdSwgJzonLCBbMTEwLCAxMjQsIDE0Ml0sIFsyMiwgMjYsIDM4XSwgKCkgPT4gdC5ib3goNC41ICogdSwgMi4yICogdSwgNC41ICogdSkpOwoJZHJhd1BhcnQoMCwgNS44ICogdSwgMCwgJyMnLCBbMjI1LCAyMjAsIDIxMF0sIFszOCwgNDAsIDUyXSwgKCkgPT4gdC5jeWxpbmRlcigzLjQgKiB1LCA0LjAgKiB1KSk7CglkcmF3UGFydCgwLCAyLjEgKiB1LCAwLCAnPScsIFsyMTUsIDg1LCA3NV0sIFs0OCwgMjIsIDI0XSwgKCkgPT4gdC5jeWxpbmRlcigyLjkgKiB1LCAzLjQgKiB1KSk7CglkcmF3UGFydCgwLCAtMS4zICogdSwgMCwgJyMnLCBbMjI1LCAyMjAsIDIxMF0sIFszOCwgNDAsIDUyXSwgKCkgPT4gdC5jeWxpbmRlcigyLjQgKiB1LCAzLjQgKiB1KSk7CglkcmF3UGFydCgwLCAtMy4zICogdSwgMCwgJy0nLCBbMTE1LCAxMzAsIDE1MF0sIFsyNCwgMjgsIDQwXSwgKCkgPT4gdC5jeWxpbmRlcigzLjAgKiB1LCAwLjcgKiB1KSk7CglkcmF3UGFydCgwLCAtNC41ICogdSwgMCwgJyonLCBbMjU1LCAyMDUsIDk1XSwgWzYwLCA0NCwgMThdLCAoKSA9PiB0LmN5bGluZGVyKDEuOSAqIHUsIDEuOCAqIHUpKTsKCWRyYXdQYXJ0KDAsIC02LjQgKiB1LCAwLCAnXicsIFsyMDUsIDc1LCA2OF0sIFs0NCwgMjAsIDIyXSwgKCkgPT4gewoJCXQucm90YXRlWigxODApOwoJCXQuY29uZSgyLjUgKiB1LCAyLjIgKiB1KTsKCX0pOwoJLy8gRHJhdyBhbiB1bmxpdCBvcmIgYXQgKGx4LCBseSwgbHopIHNvIHRoZSBwb2ludExpZ2h0IHNvdXJjZSBpcyB1bm1pc3Rha2FibGUuCgl0Lm5vTGlnaHRzKCk7CglkcmF3UGFydChseCwgbHksIGx6LCAnKicsIG1vZGUucmdiLCBbMjQsIDI4LCA0NF0sICgpID0-IHQuc3BoZXJlKDEuMSAqIHUpKTsKfSk7CgpsYWJlbExheWVyLmRyYXcoKCkgPT4gewoJY29uc3QgbGVmdCA9IC1NYXRoLmZsb29yKChsYWJlbExheWVyLmdyaWQuY29scyAtIDEpIC8gMik7Cgljb25zdCB0b3AgPSAtTWF0aC5mbG9vcihsYWJlbExheWVyLmdyaWQucm93cyAvIDIpOwoJY29uc3Qgcm93cyA9IFsKCQlbJ1RFWFRNT0RJRklFUi5QT0lOVExJR0hUJywgWzEyMCwgMjQwLCAxODBdXSwKCQlbJy0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLScsIFs3MCwgMTAwLCAxNDBdXSwKCQlbJ0NPTkNFUFQ6IExJR0hUSE9VU0UgU0VBUkNITElHSFQnLCBbMTQwLCAyMTAsIDI1NV1dLAoJCVsncG9pbnRMaWdodChyZ2IseCx5LHopIHNoYWRlcyAzRC4nLCBbMTQwLCAxNjAsIDE5MF1dLAoJCVtgT1JCOiAke01PREVTW21vZGVJbmRleF0ubmFtZX0gKCR7bW9kZUluZGV4ICsgMX0vNClgLCBbMTQwLCAyNTUsIDIwMF1dLAoJCVsnQ0xJQ0svU1BBQ0UvQVJST1dTOiBDWUNMRSBMSUdIVCcsIFsyNTUsIDIwMCwgODBdXSwKCV07Cgljb25zdCBwYW5lbFcgPSBNYXRoLm1heCguLi5yb3dzLm1hcCgocikgPT4gclswXS5sZW5ndGgpKSArIDI7Cgl0LmNsZWFyKCk7Cgl0LnByaW50QWxpZ24oJ2xlZnQnLCAndG9wJyk7Cgl0LmNlbGxDb2xvcig2LCAxMCwgMjIpOwoJdC5jaGFyKCcgJyk7Cgl0LnRyYW5zbGF0ZShsZWZ0ICsgMiArIChwYW5lbFcgLSAxKSAvIDIsIHRvcCArIDIgKyAocm93cy5sZW5ndGggKyAxKSAvIDIpOwoJdC5yZWN0KHBhbmVsVywgcm93cy5sZW5ndGggKyAyKTsKCXQucmVzZXRNYXRyaXgoKTsKCXJvd3MuZm9yRWFjaCgoW3RleHQsIGNvbG9yXSwgaSkgPT4gewoJCXQuY2hhckNvbG9yKC4uLmNvbG9yKTsKCQl0LnByaW50KHRleHQsIGxlZnQgKyAzLCB0b3AgKyAzICsgaSwgeyBtYXJrdXA6IGZhbHNlIH0pOwoJfSk7Cn0pOwoKdC53aW5kb3dSZXNpemVkKCgpID0-IHsKCXQucmVzaXplQ2FudmFzKHdpbmRvdy5pbm5lcldpZHRoLCB3aW5kb3cuaW5uZXJIZWlnaHQpOwoJY29uc3Qgc2l6ZSA9IGdldEZvbnRTaXplKCk7Cgl0LmZvbnRTaXplKHNpemUpOwoJbGFiZWxMYXllci5mb250U2l6ZShzaXplKTsKfSk7" />

## Call Signature

```ts
pointLight(
   v1, 
   v2, 
   v3, 
   position
): void;
```

Add a point light using RGB components and an object position.

### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `v1` | `number` | Red component (0-255) |
| `v2` | `number` | Green component (0-255) |
| `v3` | `number` | Blue component (0-255) |
| `position` | \{ `x`: `number`; `y`: `number`; `z`: `number`; \} | World-space position |
| `position.x` | `number` | World-space X position |
| `position.y` | `number` | World-space Y position |
| `position.z` | `number` | World-space Z position |

### Returns

`void`


## Call Signature

```ts
pointLight(
   color, 
   x, 
   y, 
   z
): void;
```

Add a point light using a color value and explicit XYZ position.

Lighting uses RGB only, so any provided alpha value is ignored.

### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `color` | \| `string` \| \[`number`, `number`, `number`\] \| \[`number`, `number`, `number`, `number`\] \| [`TextmodeColor`](../../../namespaces/color/classes/TextmodeColor.md) | Color value (CSS string, TextmodeColor, or RGB(A) array) |
| `x` | `number` | World-space X position |
| `y` | `number` | World-space Y position |
| `z` | `number` | World-space Z position |

### Returns

`void`


## Call Signature

```ts
pointLight(color, position): void;
```

Add a point light using a color value and an object position.

### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `color` | \| `string` \| \[`number`, `number`, `number`\] \| \[`number`, `number`, `number`, `number`\] \| [`TextmodeColor`](../../../namespaces/color/classes/TextmodeColor.md) | Color value (CSS string, TextmodeColor, or RGB(A) array) |
| `position` | \{ `x`: `number`; `y`: `number`; `z`: `number`; \} | World-space position |
| `position.x` | `number` | World-space X position |
| `position.y` | `number` | World-space Y position |
| `position.z` | `number` | World-space Z position |

### Returns

`void`

