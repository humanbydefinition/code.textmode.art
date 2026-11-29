---
layout: doc
editLink: false
title: ambientLight
description: Add an ambient light using a grayscale value.
category: Methods
api: true
owner: Textmodifier
kind: Method
lastModified: 2026-11-28
---

[textmode.js](../../../index.md) / [Textmodifier](../../Textmodifier.md) / ambientLight

# Method: ambientLight()

## Call Signature

```ts
ambientLight(gray): void;
```

Add an ambient light using a grayscale value.

Ambient light shines evenly from all directions.
Multiple calls are additive, so colors accumulate.
Ambient lights are frame-scoped and reset each layer draw callback.
Lighting uses RGB only, so any provided alpha value is ignored.

### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `gray` | `number` | Grayscale value (0-255) |

### Returns

`void`

### Example

<TextmodeApiSandbox profile="textmode.js" language="javascript" title="ambientLight" encoded-code="Y29uc3QgZ2V0Rm9udFNpemUgPSAoKSA9PiAod2luZG93LmlubmVyV2lkdGggPCA3MDAgPyA4IDogMTYpOwpjb25zdCB0ID0gdGV4dG1vZGUuY3JlYXRlKHsgd2lkdGg6IHdpbmRvdy5pbm5lcldpZHRoLCBoZWlnaHQ6IHdpbmRvdy5pbm5lckhlaWdodCwgZm9udFNpemU6IGdldEZvbnRTaXplKCkgfSk7CmNvbnN0IGxhYmVsTGF5ZXIgPSB0LmxheWVycy5hZGQoeyBmb250U2l6ZTogZ2V0Rm9udFNpemUoKSB9KTsKY29uc3QgTU9PRFMgPSBbCgl7IG5hbWU6ICdBQllTUycsIHJnYjogWzEyLCAxOCwgMzJdIH0sCgl7IG5hbWU6ICdLRUxQJywgcmdiOiBbMjQsIDEyOCwgODhdIH0sCgl7IG5hbWU6ICdUSEVSTUFMJywgcmdiOiBbMTY1LCA3MiwgMzBdIH0sCgl7IG5hbWU6ICdEQVdOJywgcmdiOiBbMTMwLCAxNDgsIDE3OF0gfSwKXTsKY29uc3QgU1BJUkVTID0gWwoJWy0xOCwgMTAsIC00LCAyLjYsIDEzXSwKCVstMTIsIDExLjUsIC03LCAyLjEsIDEwXSwKCVsxMi41LCAxMSwgLTYsIDIuMiwgMTFdLAoJWzE4LjUsIDkuNSwgLTMsIDIuOCwgMTRdLApdOwpsZXQgbW9vZEluZGV4ID0gMDsKCmZ1bmN0aW9uIGluayhnbHlwaCwgZmcsIGJnKSB7Cgl0LmNoYXIoZ2x5cGgpOwoJdC5jaGFyQ29sb3IoLi4uZmcpOwoJdC5jZWxsQ29sb3IoLi4uYmcpOwp9Cgp0Lm1vdXNlQ2xpY2tlZCgoKSA9PiB7Cgltb29kSW5kZXggPSAobW9vZEluZGV4ICsgMSkgJSBNT09EUy5sZW5ndGg7Cn0pOwp0LmtleVByZXNzZWQoKGV2ZW50KSA9PiB7CglpZiAoZXZlbnQua2V5ID09PSAnICcgfHwgZXZlbnQua2V5ID09PSAnQXJyb3dSaWdodCcpIG1vb2RJbmRleCA9IChtb29kSW5kZXggKyAxKSAlIE1PT0RTLmxlbmd0aDsKCWlmIChldmVudC5rZXkgPT09ICdBcnJvd0xlZnQnKSBtb29kSW5kZXggPSAobW9vZEluZGV4IC0gMSArIE1PT0RTLmxlbmd0aCkgJSBNT09EUy5sZW5ndGg7Cn0pOwoKdC5kcmF3KCgpID0-IHsKCXQuYmFja2dyb3VuZCg0LCAxMCwgMTgpOwoJY29uc3QgeyBjb2xzLCByb3dzIH0gPSB0LmdyaWQ7Cgljb25zdCB1bml0ID0gTWF0aC5taW4oY29scyAvIDQ4LCByb3dzIC8gMzIpOwoJY29uc3QgZGlzdCA9IChyb3dzICogMC41KSAvIE1hdGgudGFuKCg1NiAqIE1hdGguUEkpIC8gMzYwKTsKCWNvbnN0IGZpbGwgPSBNT09EU1ttb29kSW5kZXhdLnJnYjsKCXQucGVyc3BlY3RpdmUoNTYsIDAuMSwgNDA5Nik7Cgl0LmNhbWVyYSgwLCAtMiAqIHVuaXQsIGRpc3QsIDAsIDMgKiB1bml0LCAwKTsKCXQuYW1iaWVudExpZ2h0KGZpbGxbMF0sIGZpbGxbMV0sIGZpbGxbMl0pOwoJLy8gT25lIGRpbSB0b3AtcmlnaHQga2V5IGxpZ2h0IGxlYXZlcyBsZWZ0IGFuZCBsb3dlciBmYWNlcyBkZXBlbmRlbnQgb24gYW1iaWVudExpZ2h0LgoJdC5wb2ludExpZ2h0KDE1NSwgMTk1LCAyMzAsIDE4ICogdW5pdCwgLTE0ICogdW5pdCwgMTYgKiB1bml0KTsKCWluaygnXicsIFsxNDUsIDE2NSwgMTg1XSwgWzI0LCAzNCwgNDhdKTsKCWZvciAoY29uc3QgW3gsIHksIHosIHJhZGl1cywgaGVpZ2h0XSBvZiBTUElSRVMpIHsKCQl0LnB1c2goKTsKCQl0LnRyYW5zbGF0ZSh4ICogdW5pdCwgeSAqIHVuaXQsIHogKiB1bml0KTsKCQkvLyBDb25lIHRpcHMgcG9pbnQgZG93bndhcmQgKCtZKTsgcm90YXRlIDE4MCBkZWdyZWVzIHRvIHN0YW5kIHRyZW5jaCBzcGlyZXMgdXByaWdodC4KCQl0LnJvdGF0ZVooMTgwKTsKCQl0LmNvbmUocmFkaXVzICogdW5pdCwgaGVpZ2h0ICogdW5pdCk7CgkJdC5wb3AoKTsKCX0KCXQudHJhbnNsYXRlKDAsIDQuNSAqIHVuaXQsIDApOwoJdC5yb3RhdGVZKHQuZnJhbWVDb3VudCAqIDAuNTUpOwoJdC5yb3RhdGVaKE1hdGguc2luKHQuc2VjcyAqIDAuOSkgKiA0KTsKCWluaygnIycsIFsyMTUsIDIyNSwgMjQwXSwgWzM4LCA1MCwgNzJdKTsKCXQuZWxsaXBzb2lkKDYuMiAqIHVuaXQsIDQuMiAqIHVuaXQsIDQuMiAqIHVuaXQpOwoJdC5wdXNoKCk7Cgl0LnRyYW5zbGF0ZSgtMC44ICogdW5pdCwgLTQuNSAqIHVuaXQsIDApOwoJaW5rKCc9JywgWzIzNSwgMTg1LCAxMTBdLCBbNTIsIDM4LCAyMl0pOwoJdC5jeWxpbmRlcigxLjggKiB1bml0LCAyLjIgKiB1bml0KTsKCXQucG9wKCk7Cgl0LnRyYW5zbGF0ZSg1LjAgKiB1bml0LCAtMC4zICogdW5pdCwgMCk7CglpbmsoJ08nLCBbMTc1LCAyNDUsIDI1NV0sIFsyMiwgNjgsIDg4XSk7Cgl0LnNwaGVyZSgyLjIgKiB1bml0KTsKfSk7CgpsYWJlbExheWVyLmRyYXcoKCkgPT4gewoJY29uc3QgbGVmdCA9IC1NYXRoLmZsb29yKChsYWJlbExheWVyLmdyaWQuY29scyAtIDEpIC8gMik7Cgljb25zdCB0b3AgPSAtTWF0aC5mbG9vcihsYWJlbExheWVyLmdyaWQucm93cyAvIDIpOwoJY29uc3QgbW9vZCA9IE1PT0RTW21vb2RJbmRleF07Cgljb25zdCBsaW5lcyA9IFsKCQlbJ1RFWFRNT0RJRklFUi5BTUJJRU5UTElHSFQnLCBbMTIwLCAyNDAsIDE4MF1dLAoJCVsnLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tJywgWzcwLCAxMDAsIDE0MF1dLAoJCVsnQ09OQ0VQVDogVU5JRk9STSBTSEFET1cgRklMTCcsIFsxNDAsIDIxMCwgMjU1XV0sCgkJWydhbWJpZW50TGlnaHQocixnLGIpIGxpZnRzIHNoYWRvd3MuJywgWzE0MCwgMTYwLCAxOTBdXSwKCQlbYEFNQklFTlQ6ICR7bW9vZC5uYW1lfSAoJHttb29kLnJnYi5qb2luKCcsJyl9KWAsIFsxNDAsIDI1NSwgMjAwXV0sCgkJWydDTElDSyAvIFNQQUNFIC8gQVJST1dTOiBDWUNMRSBNT09EJywgWzI1NSwgMjAwLCA4MF1dLAoJXTsKCXQuY2xlYXIoKTsKCXQucHJpbnRBbGlnbignbGVmdCcsICd0b3AnKTsKCXQuY2VsbENvbG9yKDYsIDEwLCAyMik7Cgl0LmNoYXIoJyAnKTsKCXQudHJhbnNsYXRlKGxlZnQgKyAyMC41LCB0b3AgKyA1LjUpOwoJdC5yZWN0KDM4LCA4KTsKCXQucmVzZXRNYXRyaXgoKTsKCWxpbmVzLmZvckVhY2goKFt0ZXh0LCBjb2xvcl0sIGluZGV4KSA9PiB7CgkJdC5jaGFyQ29sb3IoLi4uY29sb3IpOwoJCXQucHJpbnQodGV4dCwgbGVmdCArIDMsIHRvcCArIDMgKyBpbmRleCwgeyBtYXJrdXA6IGZhbHNlIH0pOwoJfSk7Cn0pOwoKdC53aW5kb3dSZXNpemVkKCgpID0-IHsKCXQucmVzaXplQ2FudmFzKHdpbmRvdy5pbm5lcldpZHRoLCB3aW5kb3cuaW5uZXJIZWlnaHQpOwoJY29uc3Qgc2l6ZSA9IGdldEZvbnRTaXplKCk7Cgl0LmZvbnRTaXplKHNpemUpOwoJZm9yIChjb25zdCBsYXllciBvZiB0LmxheWVycy5hbGwpIGxheWVyLmZvbnRTaXplKHNpemUpOwp9KTs" />

## Call Signature

```ts
ambientLight(gray, alpha): void;
```

Add an ambient light using a grayscale value and alpha.

### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `gray` | `number` | Grayscale value (0-255) |
| `alpha` | `number` | Alpha value (0-255) |

### Returns

`void`


## Call Signature

```ts
ambientLight(
   v1, 
   v2, 
   v3
): void;
```

Add an ambient light using RGB components.

### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `v1` | `number` | Red component (0-255) |
| `v2` | `number` | Green component (0-255) |
| `v3` | `number` | Blue component (0-255) |

### Returns

`void`


## Call Signature

```ts
ambientLight(
   v1, 
   v2, 
   v3, 
   alpha
): void;
```

Add an ambient light using RGB components and alpha.

### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `v1` | `number` | Red component (0-255) |
| `v2` | `number` | Green component (0-255) |
| `v3` | `number` | Blue component (0-255) |
| `alpha` | `number` | Alpha value (0-255) |

### Returns

`void`


## Call Signature

```ts
ambientLight(color): void;
```

Add an ambient light using a color value.

### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `color` | \| `string` \| \[`number`, `number`, `number`\] \| \[`number`, `number`, `number`, `number`\] \| [`TextmodeColor`](../../../namespaces/color/classes/TextmodeColor.md) | Color value (CSS string, TextmodeColor, or RGB(A) array) |

### Returns

`void`

