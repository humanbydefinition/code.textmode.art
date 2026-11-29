---
layout: doc
editLink: false
title: SVGExportOptions
description: Options for exporting the textmode content to SVG format.
category: Type Aliases
api: true
kind: TypeAlias
ecosystem: textmode.js
lastModified: 2026-11-28
---

[textmode.export.js](../index.md) / SVGExportOptions

# Type Alias: SVGExportOptions

```ts
type SVGExportOptions = LayerExportOptions & object;
```

Options for exporting the textmode content to SVG format.

## Type Declaration

| Name | Type | Description |
| ------ | ------ | ------ |
| `background?` | `"transparent"` \| `"layer"` \| `color.TextmodeColor` | Canvas backdrop behind the selected layer. Defaults to `'transparent'`. `'layer'` uses the background explicitly set on the selected layer, and a TextmodeColor supplies an explicit backdrop. This is independent of cell backgrounds. |
| `drawMode?` | `"fill"` \| `"stroke"` | The drawing mode for ASCII characters. When set to `'fill'`, characters are rendered as filled shapes. When set to `'stroke'`, characters are rendered as outlines. Defaults to `'fill'`. |
| `filename?` | `string` | The filename to save the SVG file as. If not provided, a default filename is used. |
| `includeBackgroundRectangles?` | `boolean` | Whether to include cell background rectangles in the SVG output. When `false`, cell rectangles are omitted; an explicit backdrop still applies. Defaults to `true`. |
| `strokeWidth?` | `number` | The stroke width to use when drawMode is set to `'stroke'`. Defaults to `1.0`. |

