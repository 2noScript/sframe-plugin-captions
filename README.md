# SFrame Caption Templates

Source for the `sframe.captions` plugin. The public repository is `2noScript/sframe-plugin-captions`. The manifest uses the `captions_pack` contract. Each template bundles a style guide and a 640 × 360 WebP thumbnail.

Browse all 103 templates in the [gallery](GALLERY.md). Use the three-digit ID from the gallery or SFrame Library.

The root `catalog.json` maps each ID to a directory under `temps/`.

Each guide explains layout, type, timing, and motion for the style. SFrame uses its existing caption cues and Text Clip schema when creating editable subtitles.

The release workflow packages this repo when its manifest version changes or the matching tag is pushed. The first release tag is `v1.0.0` and the asset is `sframe.captions-1.0.0.zip`.
