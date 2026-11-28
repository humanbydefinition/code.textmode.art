---
layout: doc
editLink: false
title: applyMatrix
description: Multiply the current model transform by a custom 4x4 matrix.
category: Methods
api: true
owner: Textmodifier
kind: Method
lastModified: 2026-11-28
---

[textmode.js](../../../index.md) / [Textmodifier](../../Textmodifier.md) / applyMatrix

# Method: applyMatrix()

## Call Signature

```ts
applyMatrix(matrix): void;
```

Multiply the current model transform by a custom 4x4 matrix.

Current implementation supports affine TRS-style matrices (no perspective/shear).

### Parameters

| Parameter | Type |
| ------ | ------ |
| `matrix` | `ArrayLike`\<`number`\> |

### Returns

`void`

### Example

<TextmodeApiSandbox profile="textmode.js" language="javascript" title="applyMatrix" encoded-code="Y29uc3QgZm9udFNpemUgPSB3aW5kb3cuaW5uZXJXaWR0aCA8IDcwMCA_IDggOiAxNjsKY29uc3QgdCA9IHRleHRtb2RlLmNyZWF0ZSh7IHdpZHRoOiB3aW5kb3cuaW5uZXJXaWR0aCwgaGVpZ2h0OiB3aW5kb3cuaW5uZXJIZWlnaHQsIGZvbnRTaXplIH0pOwpjb25zdCBsYWJlbExheWVyID0gdC5sYXllcnMuYWRkKHsgZm9udFNpemUgfSk7CgpmdW5jdGlvbiBkcmF3TGFiZWwocm93cykgewoJY29uc3QgbGVmdCA9IC1NYXRoLmZsb29yKChsYWJlbExheWVyLmdyaWQuY29scyAtIDEpIC8gMik7Cgljb25zdCB0b3AgPSAtTWF0aC5mbG9vcihsYWJlbExheWVyLmdyaWQucm93cyAvIDIpOwoJY29uc3Qgd2lkdGggPSBNYXRoLm1heCguLi5yb3dzLm1hcCgoW3RleHRdKSA9PiBbLi4udGV4dF0ubGVuZ3RoKSkgKyAyOwoKCXQuY2xlYXIoKTsKCXQucHJpbnRBbGlnbignbGVmdCcsICd0b3AnKTsKCXQuY2VsbENvbG9yKDYsIDEwLCAyMik7Cgl0LnB1c2goKTsKCXQudHJhbnNsYXRlKGxlZnQgKyAyICsgKHdpZHRoIC0gMSkgLyAyLCB0b3AgKyAyICsgKHJvd3MubGVuZ3RoICsgMSkgLyAyKTsKCXQucmVjdCh3aWR0aCwgcm93cy5sZW5ndGggKyAyKTsKCXQucG9wKCk7CgoJcm93cy5mb3JFYWNoKChbdGV4dCwgY29sb3JdLCByb3dJbmRleCkgPT4gewoJCXQuY2hhckNvbG9yKGNvbG9yWzBdLCBjb2xvclsxXSwgY29sb3JbMl0pOwoJCXQucHJpbnQodGV4dCwgbGVmdCArIDMsIHRvcCArIDMgKyByb3dJbmRleCk7Cgl9KTsKfQoKbGV0IG1hdHJpeEFuZ2xlID0gMDsKCnQuZHJhdygoKSA9PiB7Cgl0LmJhY2tncm91bmQoNiwgMTAsIDI0KTsKCWNvbnN0IHRpbWUgPSB0LmZyYW1lQ291bnQgKiAwLjAzNTsKCWNvbnN0IGNvcyA9IE1hdGguY29zKHRpbWUpOwoJY29uc3Qgc2luID0gTWF0aC5zaW4odGltZSk7CgltYXRyaXhBbmdsZSA9ICgodGltZSAqIDE4MCkgLyBNYXRoLlBJKSAlIDM2MDsKCXQucHVzaCgpOwoJLy8gS2VlcCB0aGUgY3Jvc3NoYWlyIGNsZWFyIG9mIHRoZSBsYWJlbCBwYW5lbCBvbiB3aWRlIHNjcmVlbnMuCgl0LnRyYW5zbGF0ZSh0LmdyaWQuY29scyA-IDUyID8gMTAgOiAwLCAwKTsKCS8vIFN0YXRpYyBndWlkZSBjcm9zc2hhaXIsIGRyYXduIGJlZm9yZSB0aGUgbWF0cml4IGNoYW5nZXMgdGhlIHNwYWNlLgoJdC5jaGFyQ29sb3IoMjQsIDM4LCA3MCk7Cgl0LmNoYXIoJysnKTsKCXQubGluZSgtMTQsIDAsIDE0LCAwKTsKCXQubGluZSgwLCAtOCwgMCwgOCk7CgoJLy8gRm91ciBjb2x1bW5zIGRlc2NyaWJlIGEgWiByb3RhdGlvbjsgZmxhdCgpIGdpdmVzIHRoZSAxNiB2YWx1ZXMuCgljb25zdCB6Um90YXRpb24gPSBbCgkJW2Nvcywgc2luLCAwLCAwXSwKCQlbLXNpbiwgY29zLCAwLCAwXSwKCQlbMCwgMCwgMSwgMF0sCgkJWzAsIDAsIDAsIDFdLAoJXTsKCXQuYXBwbHlNYXRyaXgoelJvdGF0aW9uLmZsYXQoKSk7CgoJZm9yIChsZXQgc3Bva2UgPSAwOyBzcG9rZSA8IDQ7IHNwb2tlKyspIHsKCQkvLyBTcG9rZSBlbmRzIHRyYWNlIGFuIGVsbGlwc2UsIHNvIHRoZSB0dXJuIGlzIGVhc3kgdG8gc2VlLgoJCWNvbnN0IHNwb2tlWCA9IE1hdGgucm91bmQoTWF0aC5jb3MoKHNwb2tlICogTWF0aC5QSSkgLyAyKSAqIDEwKTsKCQljb25zdCBzcG9rZVkgPSBNYXRoLnJvdW5kKE1hdGguc2luKChzcG9rZSAqIE1hdGguUEkpIC8gMikgKiA1KTsKCQl0LmNoYXJDb2xvcig1NiwgMTg5LCAyNDgpOwoJCXQuY2hhcignLScpOwoJCXQubGluZSgwLCAwLCBzcG9rZVgsIHNwb2tlWSk7CgoJCS8vIFRoZSBtYXRyaXggdHVybnMgdGhlIHNwb2tlIGVuZCwgc28gZWFjaCBibG9jayByaWRlcyBpdHMgc3Bva2UuCgkJdC5wdXNoKCk7CgkJdC50cmFuc2xhdGUoc3Bva2VYLCBzcG9rZVkpOwoJCXQuY2hhckNvbG9yKDI0NCwgMTE0LCAxODIpOwoJCXQuY2VsbENvbG9yKDMwLCAxMCwgMjQsIDE4MCk7CgkJdC5jaGFyKCcjJyk7CgkJdC5yZWN0KDQsIDIpOwoJCXQucG9wKCk7Cgl9Cgl0LnBvcCgpOwp9KTsKCmxhYmVsTGF5ZXIuZHJhdygoKSA9PiB7CglkcmF3TGFiZWwoWwoJCVsnVEVYVE1PRElGSUVSLkFQUExZTUFUUklYJywgWzEyMCwgMjQwLCAxODBdXSwKCQlbJy0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLScsIFs3MCwgMTAwLCAxNDBdXSwKCQlbJ0NPTkNFUFQ6IENVU1RPTSA0eDQgTUFUUklYJywgWzE0MCwgMjEwLCAyNTVdXSwKCQlbJ011bHRpcGxpZXMgdGhlIGN1cnJlbnQgdHJhbnNmb3JtIHN0YXRlLicsIFsxNDAsIDE2MCwgMTkwXV0sCgkJWydSb3RhdGlvbiBjb2x1bW5zIHVzZSBjb3MgYW5kIHNpbi4nLCBbMTQwLCAxNjAsIDE5MF1dLAoJCVsnLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tJywgWzcwLCAxMDAsIDE0MF1dLAoJCVtgTUFUUklYIEFOR0xFOiAke21hdHJpeEFuZ2xlLnRvRml4ZWQoMCl9IERFR2AsIFsxNDAsIDI1NSwgMjAwXV0sCgldKTsKfSk7Cgp0LndpbmRvd1Jlc2l6ZWQoKCkgPT4gewoJdC5yZXNpemVDYW52YXMod2luZG93LmlubmVyV2lkdGgsIHdpbmRvdy5pbm5lckhlaWdodCk7Cgljb25zdCBuZXh0U2l6ZSA9IHdpbmRvdy5pbm5lcldpZHRoIDwgNzAwID8gOCA6IDE2OwoJdC5mb250U2l6ZShuZXh0U2l6ZSk7Cglmb3IgKGNvbnN0IGxheWVyIG9mIHQubGF5ZXJzLmFsbCkgbGF5ZXIuZm9udFNpemUobmV4dFNpemUpOwp9KTs" />

## Call Signature

```ts
applyMatrix(
   m00, 
   m01, 
   m02, 
   m03, 
   m10, 
   m11, 
   m12, 
   m13, 
   m20, 
   m21, 
   m22, 
   m23, 
   m30, 
   m31, 
   m32, 
   m33
): void;
```

### Parameters

| Parameter | Type |
| ------ | ------ |
| `m00` | `number` |
| `m01` | `number` |
| `m02` | `number` |
| `m03` | `number` |
| `m10` | `number` |
| `m11` | `number` |
| `m12` | `number` |
| `m13` | `number` |
| `m20` | `number` |
| `m21` | `number` |
| `m22` | `number` |
| `m23` | `number` |
| `m30` | `number` |
| `m31` | `number` |
| `m32` | `number` |
| `m33` | `number` |

### Returns

`void`
