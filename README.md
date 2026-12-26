# SFrame Caption Templates

Use SFrame manifest v2 (`manifest_version: 2`). Declare each item in `plugin.json` with `id`, `kind` and `entry`. Set `preview` to `{"thumbnail":"thumb.webp"}`. The ZIP contains only `plugin.json`, `LICENSE` and `plugins/`.

Source for the `sframe.captions` plugin. The public repository is `2noScript/sframe-plugin-captions`. The manifest uses the `captions_pack` contract. Each template bundles a style guide and a 640 × 360 WebP thumbnail. The thumbnail keeps the full 16:9 scene and enlarges a short caption sample so its type and backing remain visible in the Library grid.

Browse all 103 templates in the [gallery](GALLERY.md). Use the three-digit ID from the gallery or SFrame Library.

The root `plugin.json` declares each ID in `items`. Each entry points to `plugins/<slug>/guidance.md`, whose YAML header contains the template metadata.

Each guide explains layout, type, timing, and motion for the style. SFrame uses its existing caption cues and Text Clip schema when creating editable subtitles.

The original thumbnail backgrounds are kept in `scripts/source-thumbs/`. Run `bun scripts/refresh-thumbnails.mjs` to rebuild every WebP from its guide colors and layout. The script uses ImageMagick and librsvg for development; the release ZIP contains only `plugin.json`, `LICENSE`, and `plugins/`.

The release workflow packages this repo when its manifest version changes or the matching tag is pushed. The first release tag is `v1.0.0` and the asset is `sframe.captions-1.0.0.zip`.
