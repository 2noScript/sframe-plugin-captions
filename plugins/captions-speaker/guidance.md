---
id: "152"
title: Speaker Captions
category: captions
genre: dialogue
technique: [dom]
difficulty: 2
duration_s: 4
narration: true
name_vi: "Phụ đề phân vai"
description: "Phụ đề hội thoại kèm tên hoặc vai của người đang nói."
---

[Use this guide in an SFrame Comp](https://github.com/Script-Frame/sframe-plugin-system-skills/blob/main/plugins/sframe-comp/references/comp-style-guides.md)

## 1. Intent

Identify who is speaking when a scene has multiple voices or a speaker is offscreen.

## 2. Suitable content

Use for interviews, dialogue scenes and narrated films in which more than one character speaks.

## 3. Content inputs

Require the cue text and start/end times plus a speaker ID for each identified voice. Resolve it to an approved name or role. For an unidentified voice, use a neutral label when the brief requires one.

## 4. Visual direction

| Element | Default style |
| --- | --- |
| Dialogue | Near-white `#F8FAFC`, sans serif at weight 600. Start at 4% of the shorter edge with line height 1.25. [Noto Sans](https://fonts.google.com/specimen/Noto+Sans) is the type reference for the label and dialogue. |
| Caption panel | Slate `#17212B` at 95% opacity, with a narrow accent bar at the start edge. |
| Speaker label | Semibold sans serif at about 0.65 times the dialogue size. Use the same accent for the name and bar. |
| Speaker palette | Mint `#80DFC3`, blue `#A7C7FF`, peach `#FFBE98`, lavender `#D4B7FF`. Use gray `#CBD5E1` for an unidentified voice. |

Assign the palette in order of each speaker's first cue, or use the approved colors in the brief. Store the mapping before rendering so seeking gives each speaker the same color. The label identifies the speaker even when colors repeat.

## 5. Layout

Align the label above its dialogue at the start edge of a single panel. Position the panel in the lower safe area with about 8% side margins and 10% bottom clearance. Reserve room for the longest label. For overlapping voices, stack the panels from the bottom up with a gap around 0.35 em, or edit the cues according to the brief.

## 6. Timing

Show the label and speech together for each cue. Change the label exactly when the new speaker's cue starts.

## 7. Motion

Keep the block anchored while speakers change. Show the new label and line in the same frame.

## 8. Implementation

Map speaker IDs to a name and optional accent before rendering. Use one DOM element for the label and one for the cue text. Derive both from active cues at the requested tick.

Follow the [Comp font guidance](https://github.com/Script-Frame/sframe-plugin-system-skills/blob/main/plugins/sframe-comp/references/comp-style-guides.md#fonts-in-comp) before using a custom font file.

## 9. Sound

Use the recorded speaker changes in the edited dialogue. Compare one overlapping or rapid exchange against the actual mix.

## 10. Longer pieces

Reuse the name and accent mapping across scenes. Keep labels readable if two speakers alternate quickly or a speaker reappears much later.

## 11. Avoid

Avoid using color as the only speaker identifier. Leave identities unspecified when the transcript or source does not establish them.

## 12. Review

Capture the frame before and after a speaker change. Check the longest label, two adjacent cues, and any overlapping delivery.
