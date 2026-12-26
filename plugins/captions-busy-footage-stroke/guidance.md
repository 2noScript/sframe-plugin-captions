---
id: "231"
title: Busy Footage Stroke
category: captions
collection: accessible
genre: Accessible subtitles
technique: [dom]
difficulty: 1
duration_s: 4
narration: true
name_vi: "Viền chữ trên nền bận"
description: "Use a full dark outline and optional modest matte when contrast over the footage varies."
---

[Use this guide in an SFrame Comp](https://github.com/Script-Frame/sframe-plugin-system-skills/blob/main/plugins/sframe-comp/references/comp-style-guides.md#combine-a-visual-template-with-subtitles)

## 1. Intent

Use a full dark outline and optional modest matte when contrast over the footage varies.

## 2. Suitable content

Use this accessible treatment for busy footage, accessible narration and viewing with sound off. Pair it with the selected visual template and the user's target framing.

## 3. Content inputs

Require verbatim text and the start and end of each phrase from the final audio. Preserve spelling, punctuation and Vietnamese diacritics. Display additional facts, dates or labels only when provided or verified.

## 4. Visual direction

| Element | Default |
| --- | --- |
| Speech text | `#FFFFFF`, a verified heavy sans serif, weight 800. |
| Backing | `#121212`; outlined text over a restrained contrast backing. |
| Accent | `#D6D6D6` for decorative marks, rails or highlights. If the accent holds text, use `#101319` on it. |
| Type scale | Start at 5% of the shorter frame edge, line height 1.22, in the actual project ratio. |

## 5. Layout

Position the panel lower center, horizontally centered. Start with 8% side margins and 11% bottom clearance for lower captions. Use up to two speech lines per language. Keep important faces and labels clear, and preserve the region across nearby cues.

## 6. Timing

Show the whole phrase during its interval. Clear it during gaps. Derive the selected state from half-open intervals: `startTicks <= timeTicks < endTicks`.

## 7. Motion

Switch the text directly at cue boundaries. Use a stable silhouette and avoid idle movement. Sample visual changes from cue-local source time.

## 8. Implementation

Select the current phrase by its local ticks and set its text content. Style the scoped elements in the Comp's `style.css`, set text via `textContent`, and compute each state inside `renderFrame({ timeTicks })`. Follow the [Comp font guidance](https://github.com/Script-Frame/sframe-plugin-system-skills/blob/main/plugins/sframe-comp/references/comp-style-guides.md#fonts-in-comp) before embedding a custom face.

## 9. Sound

Align the cues to the edited dialogue, narration or supplied soundtrack. If the audio is trimmed, recalculate the affected local tick boundaries before rendering.

## 10. Longer pieces

Apply the same palette and baseline across scenes. Split longer cues at natural phrase boundaries and check the longest sample at the user's actual frame size.

## 11. Avoid

Keep the accent on its designated part of the cue. Avoid captions that cover graphics needed to follow the scene. Clear expired cues and use supplied alignments for any timed word emphasis.

## 12. Review

Inspect the first active frame, a midpoint and the frame after the cue ends. Seek backward into the cue and compare it with direct seek. Check wrapping, marks on Vietnamese letters, and contrast over a bright and a dark frame in Preview and the worker.
