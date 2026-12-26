---
id: "232"
title: Quiet Gap Caption
category: captions
collection: accessible
genre: Accessible subtitles
technique: [dom]
difficulty: 2
duration_s: 4
narration: true
name_vi: "Thẻ phụ đề khoảng lặng"
description: "Show verified descriptions of relevant sound in the cue gaps. Clear the block during actual silence."
---

[Use this guide in an SFrame Comp](https://github.com/Script-Frame/sframe-plugin-system-skills/blob/main/plugins/sframe-comp/references/comp-style-guides.md#combine-a-visual-template-with-subtitles)

## 1. Intent

Show verified descriptions of relevant sound in the cue gaps. Clear the block during actual silence.

## 2. Suitable content

Use this accessible treatment for busy footage, accessible narration and viewing with sound off. Pair it with the selected visual template and the user's target framing.

## 3. Content inputs

Require timestamped speech and authored sound descriptions. Use the descriptions supplied or verified in the edit. Preserve spelling, punctuation and Vietnamese diacritics. Display additional facts, dates or labels only when provided or verified.

## 4. Visual direction

| Element | Default |
| --- | --- |
| Speech text | `#EAF4F3`, a verified humanist sans serif, weight 650. |
| Backing | `#193031`; dark plate with a bracket in a reserved margin. |
| Accent | `#AECEC8` for decorative marks, rails or highlights. If the accent holds text, use `#101319` on it. |
| Type scale | Start at 4.2% of the shorter frame edge, line height 1.22, in the actual project ratio. |

## 5. Layout

Position the panel lower left, aligned to the 8% side margin. Start with 8% side margins and 11% bottom clearance for lower captions. Use up to two speech lines per language. Keep important faces and labels clear, and preserve the region across nearby cues.

## 6. Timing

Show each description only while relevant. Clear both lines during genuine silence. Derive the selected state from half-open intervals: `startTicks <= timeTicks < endTicks`.

## 7. Motion

Switch the text directly at cue boundaries. Use a stable silhouette and avoid idle movement. Sample visual changes from cue-local source time.

## 8. Implementation

Keep sound labels in a separate element from speech and derive the visible set from local cue ticks. Style the scoped elements in the Comp's `style.css`, set text via `textContent`, and compute each state inside `renderFrame({ timeTicks })`. Follow the [Comp font guidance](https://github.com/Script-Frame/sframe-plugin-system-skills/blob/main/plugins/sframe-comp/references/comp-style-guides.md#fonts-in-comp) before embedding a custom face.

## 9. Sound

Align the cues to the edited dialogue, narration or supplied soundtrack. If the audio is trimmed, recalculate the affected local tick boundaries before rendering.

## 10. Longer pieces

Apply the same palette and baseline across scenes. Split longer cues at natural phrase boundaries and check the longest sample at the user's actual frame size.

## 11. Avoid

Keep the accent on its designated part of the cue. Avoid captions that cover graphics needed to follow the scene. Clear expired cues and use supplied alignments for any timed word emphasis.

## 12. Review

Inspect the first active frame, a midpoint and the frame after the cue ends. Seek backward into the cue and compare it with direct seek. Check wrapping, marks on Vietnamese letters, and contrast over a bright and a dark frame in Preview and the worker.
