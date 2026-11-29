---
layout: doc
editLink: false
title: shift
description: Shift color channels by adding offset values.
category: Methods
api: true
owner: SynthSource
kind: Method
ecosystem: textmode.js
lastModified: 2026-11-28
---

[textmode.synth.js](../../../index.md) / [SynthSource](../../SynthSource.md) / shift

# Method: shift()

```ts
shift(
   r?, 
   g?, 
   b?, 
   a?
): this;
```

Shift color channels by adding offset values.

## Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `r?` | [`SynthParameterValue`](../../../type-aliases/SynthParameterValue.md) | Red channel shift (default: 0.5) |
| `g?` | [`SynthParameterValue`](../../../type-aliases/SynthParameterValue.md) | Green channel shift (default: 0.0) |
| `b?` | [`SynthParameterValue`](../../../type-aliases/SynthParameterValue.md) | Blue channel shift (default: 0.0) |
| `a?` | [`SynthParameterValue`](../../../type-aliases/SynthParameterValue.md) | Alpha channel shift (default: 0.0) |

## Returns

`this`

## Example

<TextmodeApiSandbox profile="textmode.synth.js" language="javascript" title="shift" encoded-code="Y29uc3QgdCA9IHRleHRtb2RlLmNyZWF0ZSh7Cgl3aWR0aDogd2luZG93LmlubmVyV2lkdGgsCgloZWlnaHQ6IHdpbmRvdy5pbm5lckhlaWdodCwKCWZvbnRTaXplOiB3aW5kb3cuaW5uZXJXaWR0aCA8IDcwMCA_IDggOiAxNiwKCXBsdWdpbnM6IFtTeW50aFBsdWdpbl0sCn0pOwoKY29uc3QgbGFiZWxMYXllciA9IHQubGF5ZXJzLmFkZCh7IGZvbnRTaXplOiB3aW5kb3cuaW5uZXJXaWR0aCA8IDcwMCA_IDggOiAxNiB9KTsKY29uc3QgY2hhbm5lbFNoaWZ0ID0gKHNlY3MsIHBoYXNlKSA9PiAwLjMgKyAwLjI4ICogTWF0aC5zaW4oc2VjcyAqIDAuOSArIHBoYXNlKTsKCmNvbnN0IG91dCA9IG9zYyg2LCAwLjIsIDAuMCkKCS5rYWxlaWQoNCkKCS5jb2xvcigwLjQ1KQoJLnNoaWZ0KAoJCSh7IHRpbWUgfSkgPT4gY2hhbm5lbFNoaWZ0KHRpbWUsIDApLAoJCSh7IHRpbWUgfSkgPT4gY2hhbm5lbFNoaWZ0KHRpbWUsIDIuMDkpLAoJCSh7IHRpbWUgfSkgPT4gY2hhbm5lbFNoaWZ0KHRpbWUsIDQuMTkpLAoJCTAuMAoJKTsKY29uc3QgZ2x5cGhzID0gb3V0LmNsb25lKCk7Cgp0LnN5bnRoKG91dC5jaGFyKGdseXBocykuY2hhck1hcCgnIC46LT0rKiMlQCcpLmNlbGxDb2xvcigwLjAyLCAwLjAyLCAwLjA1KSk7CgpsYWJlbExheWVyLmRyYXcoKCkgPT4gewoJdC5jbGVhcigpOwoJY29uc3QgeyBjb2xzLCByb3dzIH0gPSBsYWJlbExheWVyLmdyaWQ7Cgljb25zdCBbbGVmdCwgdG9wXSA9IFstTWF0aC5mbG9vcigoY29scyAtIDEpIC8gMiksIC1NYXRoLmZsb29yKHJvd3MgLyAyKV07Cgljb25zdCBydiA9IGNoYW5uZWxTaGlmdCh0LnNlY3MsIDApLnRvRml4ZWQoMik7Cgljb25zdCBndiA9IGNoYW5uZWxTaGlmdCh0LnNlY3MsIDIuMDkpLnRvRml4ZWQoMik7Cgljb25zdCBidiA9IGNoYW5uZWxTaGlmdCh0LnNlY3MsIDQuMTkpLnRvRml4ZWQoMik7Cgljb25zdCBzdGF0dXMgPSBgU2hpZnQ6ICske3J2fSwgKyR7Z3Z9LCArJHtidn0gKEEgKzAuMClgOwoJY29uc3Qgd2lkdGggPSBNYXRoLm1heCgzNiwgWy4uLnN0YXR1c10ubGVuZ3RoKSArIDI7CgoJdC5jZWxsQ29sb3IoNiwgMTAsIDIyKTsKCXQucHVzaCgpOwoJdC50cmFuc2xhdGUobGVmdCArICh3aWR0aCArIDMpIC8gMiwgdG9wICsgKDcgKyA1KSAvIDIpOwoJdC5yZWN0KHdpZHRoLCA3ICsgMik7Cgl0LnBvcCgpOwoKCXQucHJpbnRBbGlnbignbGVmdCcsICd0b3AnKTsKCXQuY2hhckNvbG9yKDEyMCwgMjQwLCAxODApOwoJdC5wcmludCgnU1lOVEhTT1VSQ0UuU0hJRlQnLCBsZWZ0ICsgMywgdG9wICsgMyk7Cgl0LmNoYXJDb2xvcig3MCwgMTAwLCAxNDApOwoJdC5wcmludCgnLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tJywgbGVmdCArIDMsIHRvcCArIDQpOwoJdC5jaGFyQ29sb3IoMTQwLCAyMTAsIDI1NSk7Cgl0LnByaW50KCdDT05DRVBUOiBDSEFOTkVMIE9GRlNFVCBTSElGVCcsIGxlZnQgKyAzLCB0b3AgKyA1KTsKCXQuY2hhckNvbG9yKDE0MCwgMTYwLCAxOTApOwoJdC5wcmludCgnQWRkcyBmcmFjdChvZmZzZXQpIHBlciBSR0JBIGNoYW5uZWwuJywgbGVmdCArIDMsIHRvcCArIDYpOwoJdC5wcmludCgnUGhhc2Utc2hpZnRlZCBSR0IgbGlmdHMgbW9ub2Nocm9tZS4nLCBsZWZ0ICsgMywgdG9wICsgNyk7Cgl0LmNoYXJDb2xvcig3MCwgMTAwLCAxNDApOwoJdC5wcmludCgnLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tJywgbGVmdCArIDMsIHRvcCArIDgpOwoJdC5jaGFyQ29sb3IoMTQwLCAyNTUsIDIwMCk7Cgl0LnByaW50KHN0YXR1cywgbGVmdCArIDMsIHRvcCArIDkpOwp9KTsKCnQud2luZG93UmVzaXplZCgoKSA9PiB7Cgl0LnJlc2l6ZUNhbnZhcyh3aW5kb3cuaW5uZXJXaWR0aCwgd2luZG93LmlubmVySGVpZ2h0KTsKCWNvbnN0IHNpemUgPSB3aW5kb3cuaW5uZXJXaWR0aCA8IDcwMCA_IDggOiAxNjsKCXQuZm9udFNpemUoc2l6ZSk7Cglmb3IgKGNvbnN0IGxheWVyIG9mIHQubGF5ZXJzLmFsbCkgbGF5ZXIuZm9udFNpemUoc2l6ZSk7Cn0pOw" />

