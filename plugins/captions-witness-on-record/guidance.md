---
id: "157"
title: Witness on Record
category: captions
collection: documentary
genre: Documentary subtitles
technique: [dom]
difficulty: 2
duration_s: 4
narration: true
name_vi: "Lời chứng"
description: "Put the named witness above the transcript and keep the accent stable through the interview."
---

[Use this guide in an SFrame Comp](https://github.com/Script-Frame/sframe-plugin-system-skills/blob/main/plugins/sframe-comp/references/comp-style-guides.md#combine-a-visual-template-with-subtitles)

## 1. Intent

Put the named witness above the transcript and keep the accent stable through the interview.

## 2. Suitable content

Use this documentary treatment for historical footage, interviews and factual narration. Pair it with the selected visual template and the user's target framing.

## 3. Content inputs

Require phrase intervals and an approved name or role for each identified speaker. Preserve spelling, punctuation and Vietnamese diacritics. Display additional facts, dates or labels only when provided or verified.

## 4. Visual direction

| Element | Default |
| --- | --- |
| Speech text | `#F5F2E9`, a verified humanist sans serif, weight 650. |
| Backing | `#262222`; plate with a narrow lead-edge accent rail. |
| Accent | `#CA9374` for decorative marks, rails or highlights. If the accent holds text, use `#101319` on it. |
| Type scale | Start at 4.2% of the shorter frame edge, line height 1.22, in the actual project ratio. |

## 5. Layout

Position the panel lower left, aligned to the 8% side margin. Start with 8% side margins and 11% bottom clearance for lower captions. Use up to two speech lines per language. Keep important faces and labels clear, and preserve the region across nearby cues.

## 6. Timing

Display the name and cue for the same interval. Preserve the assigned accent across cuts. Derive the selected state from half-open intervals: `startTicks <= timeTicks < endTicks`.

## 7. Motion

Switch the text directly at cue boundaries. Use a stable silhouette and avoid idle movement. Sample visual changes from cue-local source time.

## 8. Implementation

Resolve speaker ID to label and accent once; update the text and label together at the requested tick. Style the scoped elements in the Comp's `style.css`, set text via `textContent`, and compute each state inside `renderFrame({ timeTicks })`. Follow the [Comp font guidance](https://github.com/Script-Frame/sframe-plugin-system-skills/blob/main/plugins/sframe-comp/references/comp-style-guides.md#fonts-in-comp) before embedding a custom face.

## 9. Sound

Align the cues to the edited dialogue, narration or supplied soundtrack. If the audio is trimmed, recalculate the affected local tick boundaries before rendering.

## 10. Longer pieces

Apply the same palette and baseline across scenes. Split longer cues at natural phrase boundaries and check the longest sample at the user's actual frame size.

## 11. Avoid

Keep the accent on its designated part of the cue. Avoid captions that cover graphics needed to follow the scene. Clear expired cues and use supplied alignments for any timed word emphasis.

## 12. Review

Inspect the first active frame, a midpoint and the frame after the cue ends. Seek backward into the cue and compare it with direct seek. Check wrapping, marks on Vietnamese letters, and contrast over a bright and a dark frame in Preview and the worker.
