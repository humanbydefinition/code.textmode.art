---
layout: doc
editLink: false
title: TextmodeOverlayPointerEvents
description: Pointer-event policy for the output canvas.
category: Type Aliases
api: true
kind: TypeAlias
ecosystem: textmode.js
lastModified: 2026-11-28
---

[textmode.overlay.js](../index.md) / TextmodeOverlayPointerEvents

# Type Alias: TextmodeOverlayPointerEvents

```ts
type TextmodeOverlayPointerEvents = "auto" | "none";
```

Pointer-event policy for the output canvas.

Overlays default to `'none'` so page interaction continues through them;
opt into `'auto'` when the overlay itself must receive pointer input.

