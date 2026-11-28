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

```javascript
const size = window.innerWidth < 700 ? 8 : 16;
const t = textmode.create({
	width: window.innerWidth,
	height: window.innerHeight,
	fontSize: size,
	plugins: [ExportPlugin],
});
const glowLayer = t.layers.add({ fontSize: size, blendMode: t.BLEND_SCREEN });
const noteLayer = t.layers.add({ fontSize: size, blendMode: t.BLEND_ADDITIVE });
const labelLayer = t.layers.add({ fontSize: size });
t.exportOverlay.hide();
const targets = [
	{ name: 'NOTE', layer: noteLayer, y: -1 },
	{ name: 'GLOW', layer: glowLayer, y: 6 },
	{ name: 'BASE', layer: t.layers.base, y: 13 },
];
let report = { name: 'BASE', glyphs: 0 };
function drawBand(center, color) {
	const halfCols = Math.floor(t.grid.cols / 2);
	const time = t.frameCount * 0.03;
	for (let x = -halfCols + 2; x <= halfCols - 2; x++) {
		const y = center + Math.round(Math.sin(x * 0.12 + time + center) * 2);
		for (let d = 0; d < 3; d++) {
			t.charColor(color[0] - d * 20, color[1] - d * 25, color[2] - d * 20);
			t.print(d === 0 ? '#' : d === 1 ? '=' : '.', x, y + d);
		}
	}
}
function drawLabel(rows) {
	const left = -Math.floor((labelLayer.grid.cols - 1) / 2) + 2;
	const top = -Math.floor(labelLayer.grid.rows / 2) + 2;
	const width = Math.max(...rows.map(([text]) => text.length)) + 2;
	t.printAlign('left', 'top');
	t.push();
	t.cellColor(6, 10, 22);
	t.charColor(6, 10, 22);
	for (let row = 0; row < rows.length + 2; row++) {
		t.print('#'.repeat(width), left, top + row);
	}
	rows.forEach(([text, color], index) => {
		t.charColor(...color);
		t.print(text, left + 1, top + 1 + index);
	});
	t.pop();
}
t.draw(() => {
	t.background(5, 8, 15);
	t.printAlign('left', 'top');
	const halfCols = Math.floor(t.grid.cols / 2),
		halfRows = Math.floor(t.grid.rows / 2);
	for (let y = -halfRows; y <= halfRows; y++) {
		for (let x = -halfCols; x <= halfCols; x++) {
			const value = Math.sin(x * 0.08 + y * 0.06 + t.frameCount * 0.02) * 0.5 + 0.5;
			if (value < 0.52) continue;
			t.charColor(14 + value * 18, 28 + value * 24, 52 + value * 24);
			t.print(value > 0.78 ? '+' : '.', x, y);
		}
	}
	drawBand(13, [120, 180, 230]);
});
glowLayer.draw(() => {
	t.clear();
	drawBand(6, [255, 190, 80]);
});
noteLayer.draw(() => {
	t.clear();
	drawBand(-1, [120, 240, 180]);
});
function gesture(x, y) {
	const target = targets.find((item) => Math.abs(y - item.y) <= 2);
	if (!target) return;
	const text = t.toString({ layer: target.layer });
	report = { name: target.name, glyphs: text.replace(/\s/g, '').length };
	t.saveStrings({ filename: `layer-${target.name.toLowerCase()}`, layer: target.layer });
}
t.mousePressed(({ position }) => gesture(position.x, position.y));
t.touchStarted(({ touch }) => gesture(touch.x, touch.y));
labelLayer.draw(() => {
	t.clear();
	drawLabel([
		['EXPORTPLUGIN.LAYERTARGETS', [120, 240, 180]],
		['------------------------------------', [70, 100, 140]],
		['CONCEPT: LAYER DATA EXPORT', [140, 210, 255]],
		['Top to bottom: NOTE, GLOW, BASE.', [140, 160, 190]],
		['CLICK A RIBBON TO SAVE TXT', [255, 200, 80]],
		[`TARGET: ${report.name} / ${report.glyphs} GLYPHS`, [140, 255, 200]],
	]);
});
t.windowResized(() => {
	t.resizeCanvas(window.innerWidth, window.innerHeight);
	const nextSize = window.innerWidth < 700 ? 8 : 16;
	t.fontSize(nextSize);
	for (const layer of t.layers.all) layer.fontSize(nextSize);
});
```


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

