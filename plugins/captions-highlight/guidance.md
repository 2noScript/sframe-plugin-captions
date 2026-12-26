---
id: "151"
title: Word Highlight Captions
category: captions
genre: short-form narration
technique: [dom]
difficulty: 2
duration_s: 4
narration: true
name_vi: "Phụ đề tô sáng từng từ"
description: "Tô sáng từ đang đọc dựa vào timestamp thực của từng từ."
---

[Use this guide in an SFrame Comp](https://github.com/Script-Frame/sframe-plugin-system-skills/blob/main/plugins/sframe-comp/references/comp-style-guides.md)

## 1. Intent

Highlight the spoken word inside a steady phrase so the viewer can follow the cadence.

## 2. Suitable content

Use for quick explainers, sports highlights and short social clips with reliable word timing.

## 3. Content inputs

Require a phrase start and end, the source text, and the real start and end of each aligned word. If only phrase timings exist, obtain word alignment or use [Clean Captions](../captions-clean/guidance.md) with the user's approval.

## 4. Visual direction

| Element | Default style |
| --- | --- |
| Inactive word | Cool white `#F1F4F8` on the dark phrase plate. |
| Active word | Charcoal text `#18160D` on a warm yellow chip `#F9D85F`, with a corner radius near 0.16 em. |
| Phrase plate | Ink blue `#111827` at 92% opacity. |
| Type scale | Bold condensed sans serif at weight 750, starting at 5% of the shorter edge, with line height 1.2. [Roboto Condensed](https://fonts.google.com/specimen/Roboto+Condensed) is the type reference; verify the face and glyph coverage before use. |

Give every token identical horizontal padding in both states so the yellow chip can move without changing line breaks. Keep punctuation attached to its word.

## 5. Layout

Center the phrase inside the lower safe area, starting 13% above the bottom edge and using up to 84% of the frame width. Limit it to two lines. Preserve deliberate spaces between timed words and review the longest phrase at the requested ratio.

## 6. Timing

Show the complete phrase during its cue. Apply the accent only inside an aligned word's interval and clear it for pauses between words.

## 7. Motion

Switch the chip instantly at a word's start tick and clear it at that word's end tick. Keep baseline, letter spacing and width steady so the phrase remains fixed during speech.

## 8. Implementation

Create a span per timed token when the active phrase changes. At every requested tick, compute which word interval is active and update the corresponding class. Derive the entire visible state when seeking directly into the middle of a phrase.

Follow the [Comp font guidance](https://github.com/Script-Frame/sframe-plugin-system-skills/blob/main/plugins/sframe-comp/references/comp-style-guides.md#fonts-in-comp) before using a custom font file.

## 9. Sound

Use word boundaries aligned to the edited audio track. Preview a fast phrase and a pause against the sound.

## 10. Longer pieces

Keep cue groups short. Build the phrase timeline once from the transcript and use a sorted lookup as the volume of cues grows.

## 11. Avoid

Keep the highlight tied to real word timing. Avoid per-word scale changes and do not insert whitespace that changes punctuation or scripts that join glyphs.

## 12. Review

Capture before and after two word boundaries, during a pause, and after a backward seek. Check the accent, wrapping and audio synchronization.
