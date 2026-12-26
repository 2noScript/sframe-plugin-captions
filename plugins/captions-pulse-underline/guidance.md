---
id: "252"
title: Pulse Underline
category: captions
collection: motion
genre: Motion subtitles
technique: [dom]
difficulty: 2
duration_s: 4
narration: true
name_vi: "Gạch nhấn theo nhịp"
description: "Draw a short underline from the first tick for the chosen keyword only. Hold its shape until the cue ends."
---

[Use this guide in an SFrame Comp](https://github.com/Script-Frame/sframe-plugin-system-skills/blob/main/plugins/sframe-comp/references/comp-style-guides.md#combine-a-visual-template-with-subtitles)

## 1. Intent

Draw a short underline from the first tick for the chosen keyword only. Hold its shape until the cue ends.

## 2. Suitable content

Use this motion treatment for designed sequences where a small graphic transition supports the cue. Pair it with the selected visual template and the user's target framing.

## 3. Content inputs

Require phrase intervals and an explicitly chosen term when emphasis is needed. Preserve spelling, punctuation and Vietnamese diacritics. Display additional facts, dates or labels only when provided or verified.

## 4. Visual direction

| Element | Default |
| --- | --- |
| Speech text | `#FEF1EA`, a verified heavy sans serif, weight 800. |
| Backing | `#382929`; plate with a narrow underline under the marked word or line. |
| Accent | `#F0A281` for decorative marks, rails or highlights. If the accent holds text, use `#101319` on it. |
| Type scale | Start at 5% of the shorter frame edge, line height 1.22, in the actual project ratio. |

## 5. Layout

Position the panel centered toward the middle of the frame, away from the face or focal action. Start with 8% side margins and 11% bottom clearance for lower captions. Use up to two speech lines per language. Keep important faces and labels clear, and preserve the region across nearby cues.

## 6. Timing

Show the phrase and its selected accent together. Align to word timing only when that data is supplied. Derive the selected state from half-open intervals: `startTicks <= timeTicks < endTicks`.

## 7. Motion

Apply an ease-out mask to the accent over 170 ms. Never obscure the spoken transcript during its cue. Sample visual changes from cue-local source time.

## 8. Implementation

Build spans from the original text and mark the supplied term by its range without moving surrounding words. Style the scoped elements in the Comp's `style.css`, set text via `textContent`, and compute each state inside `renderFrame({ timeTicks })`. Follow the [Comp font guidance](https://github.com/Script-Frame/sframe-plugin-system-skills/blob/main/plugins/sframe-comp/references/comp-style-guides.md#fonts-in-comp) before embedding a custom face.

## 9. Sound

Align the cues to the edited dialogue, narration or supplied soundtrack. If the audio is trimmed, recalculate the affected local tick boundaries before rendering.

## 10. Longer pieces

Apply the same palette and baseline across scenes. Split longer cues at natural phrase boundaries and check the longest sample at the user's actual frame size.

## 11. Avoid

Keep the accent on its designated part of the cue. Avoid captions that cover graphics needed to follow the scene. Clear expired cues and use supplied alignments for any timed word emphasis.

## 12. Review

Inspect the first active frame, a midpoint and the frame after the cue ends. Seek backward into the cue and compare it with direct seek. Check wrapping, marks on Vietnamese letters, and contrast over a bright and a dark frame in Preview and the worker.
