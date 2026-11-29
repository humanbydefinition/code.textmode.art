---
layout: doc
editLink: false
title: repeat
description: Repeat coordinates in both X and Y directions.
category: Methods
api: true
owner: SynthSource
kind: Method
ecosystem: textmode.js
lastModified: 2026-11-28
---

[textmode.synth.js](../../../index.md) / [SynthSource](../../SynthSource.md) / repeat

# Method: repeat()

```ts
repeat(
   repeatX?, 
   repeatY?, 
   offsetX?, 
   offsetY?
): this;
```

Repeat coordinates in both X and Y directions.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `repeatX?` | [`SynthParameterValue`](../../../type-aliases/SynthParameterValue.md) | Number of X repetitions (default: 3.0) |
| `repeatY?` | [`SynthParameterValue`](../../../type-aliases/SynthParameterValue.md) | Number of Y repetitions (default: 3.0) |
| `offsetX?` | [`SynthParameterValue`](../../../type-aliases/SynthParameterValue.md) | X offset between repetitions (default: 0.0) |
| `offsetY?` | [`SynthParameterValue`](../../../type-aliases/SynthParameterValue.md) | Y offset between repetitions (default: 0.0) |

## Returns

`this`

## Example

<TextmodeApiSandbox profile="textmode.synth.js" language="javascript" title="repeat" encoded-code="Y29uc3QgdCA9IHRleHRtb2RlLmNyZWF0ZSh7Cgl3aWR0aDogd2luZG93LmlubmVyV2lkdGgsCgloZWlnaHQ6IHdpbmRvdy5pbm5lckhlaWdodCwKCWZvbnRTaXplOiB3aW5kb3cuaW5uZXJXaWR0aCA8IDcwMCA_IDggOiAxNiwKCXBsdWdpbnM6IFtTeW50aFBsdWdpbl0sCn0pOwoKY29uc3QgbGFiZWxMYXllciA9IHQubGF5ZXJzLmFkZCh7IGZvbnRTaXplOiB3aW5kb3cuaW5uZXJXaWR0aCA8IDcwMCA_IDggOiAxNiB9KTsKY29uc3QgY291bnRzID0gWzMsIDQsIDJdOwpjb25zdCBjdXJyZW50Q291bnQgPSAoKSA9PiBjb3VudHNbTWF0aC5mbG9vcih0LnNlY3MgKiAwLjkpICUgY291bnRzLmxlbmd0aF07CgpsYWJlbExheWVyLmRyYXcoKCkgPT4gewoJdC5jbGVhcigpOwoJY29uc3QgeyBjb2xzLCByb3dzIH0gPSBsYWJlbExheWVyLmdyaWQ7Cgljb25zdCBsZWZ0ID0gLU1hdGguZmxvb3IoKGNvbHMgLSAxKSAvIDIpOwoJY29uc3QgdG9wID0gLU1hdGguZmxvb3Iocm93cyAvIDIpOwoJY29uc3Qgd2lkdGggPSAzODsKCWNvbnN0IGxpbmVzID0gNzsKCWNvbnN0IG4gPSBjdXJyZW50Q291bnQoKTsKCXQuY2VsbENvbG9yKDYsIDEwLCAyMik7Cgl0LnB1c2goKTsKCXQudHJhbnNsYXRlKGxlZnQgKyAod2lkdGggKyAzKSAvIDIsIHRvcCArIChsaW5lcyArIDUpIC8gMik7Cgl0LnJlY3Qod2lkdGgsIGxpbmVzICsgMik7Cgl0LnBvcCgpOwoJdC5wcmludEFsaWduKCdsZWZ0JywgJ3RvcCcpOwoJdC5jaGFyQ29sb3IoMTIwLCAyNDAsIDE4MCk7Cgl0LnByaW50KCdTWU5USFNPVVJDRS5SRVBFQVQnLCBsZWZ0ICsgMywgdG9wICsgMyk7Cgl0LmNoYXJDb2xvcig3MCwgMTAwLCAxNDApOwoJdC5wcmludCgnLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tJywgbGVmdCArIDMsIHRvcCArIDQpOwoJdC5jaGFyQ29sb3IoMTQwLCAyMTAsIDI1NSk7Cgl0LnByaW50KCdDT05DRVBUOiAyRCBCUklDSyBUSUxJTkcnLCBsZWZ0ICsgMywgdG9wICsgNSk7Cgl0LmNoYXJDb2xvcigxNDAsIDE2MCwgMTkwKTsKCXQucHJpbnQoJ1JlcGVhdHMgc3BhY2UgaW50byBYIGFuZCBZIGNlbGxzLicsIGxlZnQgKyAzLCB0b3AgKyA2KTsKCXQucHJpbnQoJ29mZnNldFggc2hpZnRzIGFsdGVybmF0ZSByb3dzLicsIGxlZnQgKyAzLCB0b3AgKyA3KTsKCXQuY2hhckNvbG9yKDcwLCAxMDAsIDE0MCk7Cgl0LnByaW50KCctLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0nLCBsZWZ0ICsgMywgdG9wICsgOCk7Cgl0LmNoYXJDb2xvcigxNDAsIDI1NSwgMjAwKTsKCXQucHJpbnQoYEdSSUQ6ICR7bn14JHtufSB8IE9GRlNFVCBYOiAwLjUwYCwgbGVmdCArIDMsIHRvcCArIDkpOwp9KTsKCmNvbnN0IHRpbGVzID0gc2hhcGUoNCwgMC43MiwgMC4wOCkKCS5kaWZmKHNoYXBlKDQsIDAuMzYsIDAuMDgpKQoJLmFkZChzaGFwZSg0LCAwLjE4LCAwLjA2KSkKCS5yb3RhdGUoMCwgMC40NSkKCS5yZXBlYXQoY3VycmVudENvdW50LCBjdXJyZW50Q291bnQsIDAuNSwgMCk7Cgpjb25zdCBnbHlwaHMgPSB0aWxlcy5jbG9uZSgpOwoKdC5zeW50aCh0aWxlcy5jb2xvcigxLjAsIDAuNjYsIDAuMjUpLmNoYXIoZ2x5cGhzKS5jaGFyTWFwKCcgLjotPSsqIyVAJykuY2VsbENvbG9yKDAuMDMsIDAuMDIsIDAuMDgpKTsKCnQud2luZG93UmVzaXplZCgoKSA9PiB7Cgl0LnJlc2l6ZUNhbnZhcyh3aW5kb3cuaW5uZXJXaWR0aCwgd2luZG93LmlubmVySGVpZ2h0KTsKCWNvbnN0IHNpemUgPSB3aW5kb3cuaW5uZXJXaWR0aCA8IDcwMCA_IDggOiAxNjsKCXQuZm9udFNpemUoc2l6ZSk7Cglmb3IgKGNvbnN0IGxheWVyIG9mIHQubGF5ZXJzLmFsbCkgbGF5ZXIuZm9udFNpemUoc2l6ZSk7Cn0pOw" />

