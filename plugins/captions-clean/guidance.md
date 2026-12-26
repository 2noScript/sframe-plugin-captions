---
id: "150"
title: Clean Captions
category: captions
genre: dialogue and narration
technique: [dom]
difficulty: 1
duration_s: 4
narration: true
name_vi: "Phụ đề tối giản"
description: "Phụ đề hội thoại theo câu với nền tối nhẹ và bố cục ổn định."
---

[Use this guide in an SFrame Comp](https://github.com/Script-Frame/sframe-plugin-system-skills/blob/main/plugins/sframe-comp/references/comp-style-guides.md)

## 1. Intent

Make spoken lines readable over moving footage with steady, neutral captions.

## 2. Suitable content

Use for narration, interviews with one main speaker, and scenes where the picture should remain the focus.

## 3. Content inputs

Require each cue's text, start and end. Preserve the spoken language and punctuation. Accept an optional safe margin or type specification from the brief.

## 4. Visual direction

| Element | Default style |
| --- | --- |
| Text | Warm white `#FFF8E8`, weight 600. [Be Vietnam Pro](https://fonts.google.com/specimen/Be+Vietnam+Pro) is the type reference; use a verified sans serif in the Comp. |
| Plate | Near-black `#28241F` at 94% opacity. Use one understated rectangular plate for the whole cue. |
| Type scale | Start at 4.1% of the frame's shorter edge, with line height 1.25. |

This template reads as a restrained documentary caption. Keep the whole phrase in one color and use the plate to preserve contrast over bright or busy footage.

## 5. Layout

Center the plate horizontally, starting 10% above the bottom edge. Use an 8% side margin and at most two lines. Set horizontal and vertical padding to roughly 0.55 em and 0.3 em. Move the region above graphics the viewer needs to read and reflow the text for the actual frame.

## 6. Timing

Show each cue from its start tick until its end tick. Leave genuine speech gaps transparent. Split long lines around punctuation and natural breath breaks.

## 7. Motion

Keep the caption baseline stable. Use direct cue changes so the first visible glyph appears at the intended tick.

## 8. Implementation

Create a scoped caption element in `index.html`, style it in `style.css`, and select the active cue in `renderFrame({ timeTicks })`. Set cue text through `textContent` and clear it during gaps.

Follow the [Comp font guidance](https://github.com/Script-Frame/sframe-plugin-system-skills/blob/main/plugins/sframe-comp/references/comp-style-guides.md#fonts-in-comp) before using a custom font file.

## 9. Sound

Align each cue to the final narration or dialogue after any trim. Recalculate cue times if the audio edit changes.

## 10. Longer pieces

Keep the same text region across the film. Inspect cue length, tone marks and contrast after a scene or layout change.

## 11. Avoid

Avoid splitting a phrase at an arbitrary character count, leaving a stale caption after its end, or scaling down type to fit excessively long text.

## 12. Review

Capture the first and last active frame of a cue, one silent gap, and a bright or busy shot. Seek into the cue from both directions and verify the same result.
