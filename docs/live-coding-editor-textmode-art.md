---
title: editor.textmode.art
description: Use editor.textmode.art for browser-based ASCII synthesis with textmode.js and textmode.synth.js.
---

<script setup>
import { GalleryCard } from '../.vitepress/theme/components/Gallery'
import galleryData from '../.vitepress/data/gallery.json'

const editorItem = {
  id: 'editor-textmode-art',
  ...galleryData['editor-textmode-art']
}
</script>

# editor.textmode.art

[`editor.textmode.art`](https://editor.textmode.art/) is a browser-based live coding environment for procedural text generation and ASCII synthesis. It combines `textmode.js` with `textmode.synth.js` to provide a focused workflow for building animated textmode patches directly in the browser. (〜￣△￣)〜

Unlike [flok.cc](/docs/live-coding-flok-cc), which is built around collaborative sessions and multi-tool performances, `editor.textmode.art` is a dedicated single-surface environment for writing and iterating on textmode synth sketches.

<GalleryCard :item="editorItem" />

## Getting started

1. Visit [editor.textmode.art](https://editor.textmode.art/).
2. Start from the default sketch or open the **examples** tab from the system menu.
3. Edit the code and let the sketch auto-run, or press `Ctrl+Enter` to run it manually.

The editor saves your code locally in the browser, so you can close the page and continue later.

## The synthesis model

`editor.textmode.art` exposes the standard `textmode.js` sketch API through the global `t` variable and adds the source-building functions from `textmode.synth.js`.

The core idea is that a textmode frame is split into separate channels:

- `char(...)` controls which glyphs are rendered
- `charColor(...)` controls glyph color
- `cellColor(...)` controls background cell color
- `paint(...)` drives glyph and cell color together

This lets you drive structure, foreground color, and background color independently.

## Basic example

```js
t.fontSize(16);

const characters = voronoi(8, 0.3).rotate(() => t.secs * 0.2);

const colors = gradient().scrollX(0.5).colorama(0.5);

const background = osc(10, 0.1, 0.5).rotate(1.57).modulate(noise(3, 0.1), 0.5);

t.layers.base.synth(char(characters).charColor(colors).cellColor(background));
```

This patch uses three different synth sources:

- a `voronoi()` pattern for glyph selection
- a scrolling `gradient()` for glyph color
- an `osc()` pattern for the cell background

## Character maps

One of the most useful controls in `editor.textmode.art` is `charMap(...)`, which limits the glyph set used by `char(...)`.

```js
const matrixData = noise(4, 0.2).pixelate(30).scrollY(1, 0.2);

const matrixColor = solid(0, 1, 0).mult(noise());

t.layers.base.synth(char(matrixData).charMap("01").charColor(matrixColor));
```

Changing the character map can completely change the look of a patch, even when the underlying source stays the same.

## Layering

`editor.textmode.art` supports the full `textmode.js` layer system. You can stack synth layers with different blend modes, opacity values, offsets, and rotations, then combine them with direct drawing commands.

```js
t.layers.base.synth(
  char(osc(10, 0.1, 0.5).kaleid(6))
    .charColor(gradient().hue(() => t.secs * 0.1))
    .cellColor(solid(0.05, 0.05, 0.1))
    .charMap("░▒▓█"),
);

const layer2 = t.layers.add({ blendMode: t.BLEND_SCREEN, opacity: 0.7 });

layer2.synth(
  char(voronoi(12, 0.2))
    .charColor(osc(5, 0.1).colorama(0.3))
    .cellColor(solid(0, 0, 0, 0))
    .charMap("○●◐◑"),
);

layer2.draw(() => {
  const time = t.secs;
  layer2.offset(Math.sin(time * 0.5) * 50, Math.cos(time * 0.5) * 50);
});
```

Because the app uses standard `textmode.js` layers, you can also apply filters, draw text or geometry on top, and mix procedural sources with manual drawing.

## Code controls

`editor.textmode.art` can generate an interactive controls panel directly from inline comment directives in your sketch. Because each control patches its literal directly in the editor, your code stays the single source of truth, and share links automatically preserve the current values.

```js
const FONT_SIZE = 16; // @select 8, 16, 32 group="grid"
const SPEED = 1.5; // @slider 0..5 step=0.1 group="motion"
const INVERT = false; // @toggle group="motion"
const STREAM_LENGTH = 8192; // @slider 1024..16384 step=1024 commit=release group="grid"
const ACCENT = "#867ade"; // @color label="accent color" group="colors"
```

### Supported directives

| Directive | Target literal | Description |
| --- | --- | --- |
| `@slider <min>..<max>` | JS `number`, GLSL `float` / `int` / `uint` | Renders a slider with an editable numeric readout (double-click the value to type an exact number). |
| `@toggle` | JS or GLSL `boolean` (`true` / `false`) | Renders an on/off switch. |
| `@select <a, b, ...>` | JS `string` / `number`, GLSL `int` / `uint` | Renders a segmented control (up to 4 short options) or a dropdown menu. Requires at least 2 distinct options; quote options that contain spaces or commas. |
| `@color` | JS hex string (`#rgb` or `#rrggbb`) | Renders a color swatch button that opens a color picker popover with live preview, hex input, **cancel**, and **apply**. Preserves the original quote style and hex letter case. |

### Modifiers

Append optional `key=value` modifiers after the directive arguments. Wrap values that contain spaces in single or double quotes.

| Modifier | Applies to | Description |
| --- | --- | --- |
| `step=<n>` | `@slider` | Sets the step increment (finite number `> 0`; integers only for GLSL `int` and `uint`). If omitted, the editor derives a step from the range and literal type. |
| `label="..."` | All | Overrides the display label in the panel. By default, variable names are humanized (for example, `CHAR_SPEED` or `u_charSpeed` becomes `char speed`). |
| `group="..."` | All | Places controls into collapsible named sections in first-appearance order. |
| `commit=live` / `commit=release` | All | Defaults to `live` (throttled updates while dragging). Use `commit=release` to update the code while dragging and re-run the sketch only on pointer release—useful for shader recompiles or large buffer reallocations. |

### Placement and bindable targets

Place a directive either as a trailing comment on the same line as the target literal or as a standalone comment on the line immediately above it:

```js
// @slider 0..10 step=0.5 group="motion"
let waveSpeed = 2.5;

const config = {
  density: 12, // @slider 4..32 step=1 group="grid"
  palette: "neon", // @select mono, neon, warm, cool group="colors"
};
```

In JavaScript, directives bind to literals in variable declarations (`const`, `let`, `var`), simple assignments (`config.speed = 1.5;`), and object properties (`speed: 1.5`).

Directives also work inside static `#version 300 es` GLSL template literals (without `${...}` interpolations) for `const` declarations and simple assignments:

```js
const SHADER = `#version 300 es
precision highp float;
const float STALL_CHANCE = 0.15; // @slider 0..0.9 step=0.01 commit=release group="motion"
const bool MIRROR = false; // @toggle commit=release group="motion"
`;
```

GLSL literals preserve their numeric format, including decimal floats (`1.0`, `0.5f`) and unsigned integer suffixes (`3u`).

### Panel and editor integration

- **Visibility and layout**: On desktop (`>= 768px`), the panel opens automatically when a sketch defines controls and can be dragged anywhere on screen (double-click the header or click the dock icon to snap it back). On mobile (`< 768px`), it starts collapsed and opens as a bottom sheet.
- **Editor navigation**: Hover a control row to highlight its literal in the editor, or click its label to jump directly to that line.
- **Undo and reset**: Each slider drag or color picker edit is grouped into a single undo stop, so one `Ctrl+Z` / `Cmd+Z` reverts the whole adjustment. Modified controls show an individual reset button, and the panel header includes **reset all**.
- **Authoring help**: Type `// @` in the editor for directive completions, hover a directive for inline documentation, and watch editor warning markers for malformed directives without breaking valid controls.
- **Share safety**: Controls stay hidden while an untrusted shared sketch is locked, and render disabled when viewing a shared sketch in read-only mode.

## Editor workflow

The app is designed for quick iteration:

- code runs automatically by default
- `Ctrl+Enter` runs the current sketch
- `Ctrl+Shift+R` resets and re-runs the sketch
- `Ctrl+Shift+K` toggles the code controls panel
- `Ctrl+Shift+H` hides or shows the editor UI
- the **examples** tab and gallery routes include runnable sketches
- editor settings such as font size, line numbers, and backdrop can be adjusted from the system menu

If you already work with Hydra-style source chains, the workflow will feel familiar, but the output is tuned for glyph-based rendering rather than raw pixels.

## Sharing

`editor.textmode.art` can generate share links that encode the current sketch directly in the URL. When a shared sketch is opened, the code is shown behind an unlock step before it runs.

## Related APIs

- [`textmode.js`](/api/textmode.js/)
- [`textmode.synth.js`](/api/textmode.synth.js/)
- [`textmode.filters.js`](/api/textmode.filters.js/)

## Resources

- **App**: [https://editor.textmode.art/](https://editor.textmode.art/)
- **Repository**: [https://github.com/humanbydefinition/editor.textmode.art](https://github.com/humanbydefinition/editor.textmode.art)
