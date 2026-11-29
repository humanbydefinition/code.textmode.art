---
layout: doc
editLink: false
title: TextmodeVector
description: Mutable two- or three-dimensional vector for creative-coding math.
category: Classes
api: true
kind: Class
lastModified: 2026-11-28
hasConstructor: true
---

[textmode.js](../index.md) / TextmodeVector

# Class: TextmodeVector

Mutable two- or three-dimensional vector for creative-coding math.

`TextmodeVector` stores public `x`, `y`, and `z` components and uses
chainable mutating methods for common motion, steering, and force operations.

Use [Textmodifier.createVector](Textmodifier/methods/createVector.md) to create vectors inside a sketch.

## Example

<TextmodeApiSandbox profile="textmode.js" language="javascript" title="TextmodeVector" encoded-code="Y29uc3QgZm9udFNpemUgPSB3aW5kb3cuaW5uZXJXaWR0aCA8IDcwMCA_IDggOiAxNjsKY29uc3QgdCA9IHRleHRtb2RlLmNyZWF0ZSh7IHdpZHRoOiB3aW5kb3cuaW5uZXJXaWR0aCwgaGVpZ2h0OiB3aW5kb3cuaW5uZXJIZWlnaHQsIGZvbnRTaXplIH0pOwpjb25zdCBsYWJlbExheWVyID0gdC5sYXllcnMuYWRkKHsgZm9udFNpemUgfSk7CgovLyBjcmVhdGVWZWN0b3IgcmV0dXJucyBhIG11dGFibGUgdmVjdG9yIHdpdGggY2hhaW5hYmxlIG1hdGggbWV0aG9kcy4KY29uc3QgcG9zaXRpb24gPSB0LmNyZWF0ZVZlY3RvcigtMTgsIC02KTsKY29uc3QgdmVsb2NpdHkgPSB0LmNyZWF0ZVZlY3RvcigwLjUsIDAuMTIpOwpjb25zdCB0YXJnZXQgPSB0LmNyZWF0ZVZlY3RvcigpOwpjb25zdCB0cmFpbCA9IFtdOwoKZnVuY3Rpb24gcGxvdChwb2ludCwgZ2x5cGgsIHIsIGcsIGIpIHsKCXQuY2hhckNvbG9yKHIsIGcsIGIpOwoJdC5wcmludChnbHlwaCwgTWF0aC5yb3VuZChwb2ludC54KSwgTWF0aC5yb3VuZChwb2ludC55KSk7Cn0KCmZ1bmN0aW9uIGRyYXdMYWJlbChyb3dzKSB7Cgljb25zdCBsZWZ0ID0gLU1hdGguZmxvb3IoKGxhYmVsTGF5ZXIuZ3JpZC5jb2xzIC0gMSkgLyAyKTsKCWNvbnN0IHRvcCA9IC1NYXRoLmZsb29yKGxhYmVsTGF5ZXIuZ3JpZC5yb3dzIC8gMik7Cgljb25zdCB3aWR0aCA9IE1hdGgubWF4KC4uLnJvd3MubWFwKChbdGV4dF0pID0-IFsuLi50ZXh0XS5sZW5ndGgpKSArIDI7Cgl0LmNsZWFyKCk7Cgl0LnByaW50QWxpZ24oJ2xlZnQnLCAndG9wJyk7Cgl0LmNlbGxDb2xvcig2LCAxMCwgMjIpOwoJdC5wdXNoKCk7Cgl0LnRyYW5zbGF0ZShsZWZ0ICsgMiArICh3aWR0aCAtIDEpIC8gMiwgdG9wICsgMiArIChyb3dzLmxlbmd0aCArIDEpIC8gMik7Cgl0LnJlY3Qod2lkdGgsIHJvd3MubGVuZ3RoICsgMik7Cgl0LnBvcCgpOwoJcm93cy5mb3JFYWNoKChbdGV4dCwgY29sb3JdLCByb3dJbmRleCkgPT4gewoJCXQuY2hhckNvbG9yKGNvbG9yWzBdLCBjb2xvclsxXSwgY29sb3JbMl0pOwoJCXQucHJpbnQodGV4dCwgbGVmdCArIDMsIHRvcCArIDMgKyByb3dJbmRleCk7Cgl9KTsKfQoKdC5kcmF3KCgpID0-IHsKCXQuYmFja2dyb3VuZCg0LCA3LCAxNik7Cgljb25zdCB0aW1lID0gdC5mcmFtZUNvdW50ICogMC4wNDU7Cgljb25zdCByYWRpdXNYID0gTWF0aC5tYXgoOCwgdC5ncmlkLmNvbHMgLyA0KTsKCWNvbnN0IHJhZGl1c1kgPSBNYXRoLm1heCg0LCB0LmdyaWQucm93cyAvIDQpOwoJdGFyZ2V0LnNldChNYXRoLmNvcyh0aW1lKSAqIHJhZGl1c1gsIE1hdGguc2luKHRpbWUgKiAwLjgpICogcmFkaXVzWSk7CgkvLyBTdGVlciB0b3dhcmQgdGhlIHRhcmdldDogY29weSBpdCwgc2V0IHRoZSBzcGVlZCwgc3VidHJhY3QsIHRoZW4gbGltaXQuCgljb25zdCB0b1RhcmdldCA9IHRhcmdldC5jb3B5KCkuc3ViKHBvc2l0aW9uKTsKCWNvbnN0IHNwZWVkID0gdC5tYXAoTWF0aC5taW4odG9UYXJnZXQubWFnKCksIDIwKSwgMCwgMjAsIDAuMDgsIDAuNzQpOwoJY29uc3QgZGVzaXJlZCA9IHRvVGFyZ2V0LmNvcHkoKS5zZXRNYWcoc3BlZWQpOwoJY29uc3Qgc3RlZXJpbmcgPSBkZXNpcmVkLnN1Yih2ZWxvY2l0eSkubGltaXQoMC4wNDUpOwoJdmVsb2NpdHkuYWRkKHN0ZWVyaW5nKS5saW1pdCgwLjgyKTsKCXBvc2l0aW9uLmFkZCh2ZWxvY2l0eSk7Cgl0cmFpbC5wdXNoKHBvc2l0aW9uLmNvcHkoKSk7CglpZiAodHJhaWwubGVuZ3RoID4gMjgpIHRyYWlsLnNoaWZ0KCk7CgoJLy8gT2xkZXIgdHJhaWwgcG9pbnRzIGZhZGUgb3V0IGFuZCB1c2UgbGlnaHRlciBnbHlwaHMuCglmb3IgKGxldCBpID0gMDsgaSA8IHRyYWlsLmxlbmd0aDsgaSArPSAxKSB7CgkJY29uc3QgZmFkZSA9IGkgLyB0cmFpbC5sZW5ndGg7CgkJbGV0IGdseXBoID0gJy4nOwoJCWlmIChmYWRlID4gMC43MikgZ2x5cGggPSAnKic7CgkJZWxzZSBpZiAoZmFkZSA-IDAuNDIpIGdseXBoID0gJysnOwoJCXBsb3QodHJhaWxbaV0sIGdseXBoLCA3MCArIGZhZGUgKiAxMjAsIDEyMCArIGZhZGUgKiAxMjAsIDI1NSk7Cgl9CgkvLyBTaG9ydCByYXkgYWxvbmcgdGhlIGN1cnJlbnQgdmVsb2NpdHkuCgljb25zdCB1bml0VmVsb2NpdHkgPSB2ZWxvY2l0eS5jb3B5KCkuc2V0TWFnKDEpOwoJZm9yIChsZXQgc3RlcCA9IDE7IHN0ZXAgPD0gNTsgc3RlcCArPSAxKSB7CgkJcGxvdChwb3NpdGlvbi5jb3B5KCkuYWRkKHVuaXRWZWxvY2l0eS5jb3B5KCkuc2V0TWFnKHN0ZXApKSwgJy0nLCAxMjAsIDI1NSwgMTgwKTsKCX0KCglwbG90KHRhcmdldCwgJ3gnLCAyNTUsIDEyMCwgMTUwKTsKCS8vIFNtYWxsIGNyb3NzaGFpciBtYXJrcyB0aGUgbW92aW5nIHRhcmdldC4KCXBsb3QodGFyZ2V0LmNvcHkoKS5hZGQoMCwgLTEpLCAnfCcsIDI1NSwgODAsIDEyMCk7CglwbG90KHRhcmdldC5jb3B5KCkuYWRkKC0xLCAwKSwgJy0nLCAyNTUsIDgwLCAxMjApOwoJcGxvdCh0YXJnZXQuY29weSgpLmFkZCgxLCAwKSwgJy0nLCAyNTUsIDgwLCAxMjApOwoJcGxvdChwb3NpdGlvbiwgJ0AnLCAxMTAsIDI1NSwgMTcwKTsKfSk7CgpsYWJlbExheWVyLmRyYXcoKCkgPT4gewoJZHJhd0xhYmVsKFsKCQlbJ1RFWFRNT0RJRklFUi5DUkVBVEVWRUNUT1InLCBbMTIwLCAyNDAsIDE4MF1dLAoJCVsnLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tJywgWzcwLCAxMDAsIDE0MF1dLAoJCVsnQ09OQ0VQVDogU0VFS0lORyBNT1RJT04nLCBbMTQwLCAyMTAsIDI1NV1dLAoJCVsnVGFyZ2V0IG1pbnVzIHBvc2l0aW9uIGlzIGRlc2lyZWQuJywgWzE0MCwgMTYwLCAxOTBdXSwKCQlbJ3NldE1hZywgc3ViIGFuZCBsaW1pdCBzdGVlciBpdC4nLCBbMTQwLCAxNjAsIDE5MF1dLAoJCVsnLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tJywgWzcwLCAxMDAsIDE0MF1dLAoJCVtgRElTVDogJHtwb3NpdGlvbi5kaXN0KHRhcmdldCkudG9GaXhlZCgxKX0gIFNQRUVEOiAke3ZlbG9jaXR5Lm1hZygpLnRvRml4ZWQoMil9YCwgWzE0MCwgMjU1LCAyMDBdXSwKCQlbYEhFQURJTkc6ICR7KCh2ZWxvY2l0eS5oZWFkaW5nKCkgKyAzNjApICUgMzYwKS50b0ZpeGVkKDApfSBERUdgLCBbMTQwLCAyNTUsIDIwMF1dLAoJXSk7Cn0pOwoKdC53aW5kb3dSZXNpemVkKCgpID0-IHsKCXQucmVzaXplQ2FudmFzKHdpbmRvdy5pbm5lcldpZHRoLCB3aW5kb3cuaW5uZXJIZWlnaHQpOwoJY29uc3Qgc2l6ZSA9IHdpbmRvdy5pbm5lcldpZHRoIDwgNzAwID8gOCA6IDE2OwoJdC5mb250U2l6ZShzaXplKTsKCWZvciAoY29uc3QgbGF5ZXIgb2YgdC5sYXllcnMuYWxsKSBsYXllci5mb250U2l6ZShzaXplKTsKCXRyYWlsLmxlbmd0aCA9IDA7Cn0pOw" />

## Constructors

### Constructor

```ts
new TextmodeVector(
   x?, 
   y?, 
   z?
): TextmodeVector;
```

Create a new vector with the given components.

#### Parameters

| Parameter | Type | Default value | Description |
| ------ | ------ | ------ | ------ |
| `x?` | `number` | `0` | X component. |
| `y?` | `number` | `0` | Y component. |
| `z?` | `number` | `0` | Z component. |

#### Returns

`TextmodeVector`

## Properties

### x

```ts
x: number;
```

X component.


***

### y

```ts
y: number;
```

Y component.


***

### z

```ts
z: number;
```

Z component.


## Methods

| Method | Description |
| ------ | ------ |
| [add](TextmodeVector/methods/add.md) | Add components to this vector. |
| [copy](TextmodeVector/methods/copy.md) | Create a copy of this vector. |
| [cross](TextmodeVector/methods/cross.md) | Calculate the cross product with another vector-like value. |
| [dist](TextmodeVector/methods/dist.md) | Calculate the distance to another vector-like point. |
| [div](TextmodeVector/methods/div.md) | Divide this vector by a scalar. |
| [dot](TextmodeVector/methods/dot.md) | Calculate the dot product with another vector-like value. |
| [heading](TextmodeVector/methods/heading.md) | Calculate this vector's 2D heading in degrees. |
| [limit](TextmodeVector/methods/limit.md) | Limit this vector's magnitude. |
| [mag](TextmodeVector/methods/mag.md) | Calculate this vector's magnitude. |
| [magSq](TextmodeVector/methods/magSq.md) | Calculate this vector's squared magnitude. |
| [mult](TextmodeVector/methods/mult.md) | Multiply this vector by a scalar. |
| [normalize](TextmodeVector/methods/normalize.md) | Normalize this vector to length `1`. |
| [set](TextmodeVector/methods/set.md) | Set this vector's components. |
| [setMag](TextmodeVector/methods/setMag.md) | Set this vector's magnitude. |
| [sub](TextmodeVector/methods/sub.md) | Subtract components from this vector. |
