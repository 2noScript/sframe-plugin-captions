#!/usr/bin/env node

import { execFileSync } from "node:child_process"
import { copyFileSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs"
import { tmpdir } from "node:os"
import { dirname, join, resolve } from "node:path"
import { fileURLToPath } from "node:url"

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..")
const originals = join(root, "scripts", "source-thumbs")
const catalog = JSON.parse(readFileSync(join(root, "catalog.json"), "utf8"))

function row(guide, name) {
  return guide.split("\n").find((line) => line.startsWith(`| ${name} |`)) ?? ""
}

function color(guide, name, fallback) {
  return row(guide, name).match(/#[0-9a-fA-F]{6}/)?.[0] ?? fallback
}

function position(guide) {
  const layout = guide.split("\n").find((line) => line.startsWith("Position the panel")) ?? ""
  if (layout.includes("top center")) return "top"
  if (layout.includes("toward the middle")) return "middle"
  if (layout.includes("lower right")) return "right"
  if (layout.includes("lower left")) return "left"
  return "center"
}

function accents(description, x, y, hue) {
  if (/top rule|framed by thin rules/i.test(description)) return `<path d="M${x} ${y}h430 M${x} ${y + 86}h430" stroke="${hue}" stroke-width="4"/>`
  if (/lead-edge accent rail|full-color band|accent strip/i.test(description)) return `<rect x="${x}" y="${y}" width="9" height="86" fill="${hue}"/>`
  if (/underline|progress rule/i.test(description)) return `<rect x="${x + 25}" y="${y + 75}" width="180" height="4" fill="${hue}"/>`
  if (/quotation glyph/i.test(description)) return `<text x="${x + 15}" y="${y + 66}" fill="${hue}" font-family="Georgia" font-size="64">“</text>`
  if (/bracket/i.test(description)) return `<path d="M${x + 14} ${y + 13}h14 M${x + 14} ${y + 13}v60 M${x + 14} ${y + 73}h14" stroke="${hue}" stroke-width="4" fill="none"/>`
  if (/status dot/i.test(description)) return `<circle cx="${x + 27}" cy="${y + 44}" r="9" fill="${hue}"/>`
  if (/grid header/i.test(description)) return `<path d="M${x} ${y + 17}h430 M${x + 66} ${y}v86" stroke="${hue}" stroke-width="2"/>`
  if (/attached tab|accent tag/i.test(description)) return `<rect x="${x + 18}" y="${y - 11}" width="86" height="16" rx="3" fill="${hue}"/>`
  return ""
}

function svgFor(entry, guide, background) {
  const speechRow = row(guide, "Speech text") || row(guide, "Text") || row(guide, "Dialogue")
  const speech = speechRow.match(/#[0-9a-fA-F]{6}/)?.[0] ?? "#FFF8E8"
  const backingRow = row(guide, "Backing") || row(guide, "Plate")
  const backing = backingRow.match(/#[0-9a-fA-F]{6}/)?.[0] ?? "#252A2D"
  const accent = color(guide, "Accent", "#80DFC3")
  const serif = /Georgia/i.test(speechRow) || (/serif/i.test(speechRow) && !/sans[ -]serif/i.test(speechRow))
  const family = serif ? "Georgia" : /mono|Courier/i.test(speechRow) ? "Courier New" : "Verdana"
  const placement = position(guide)
  const x = placement === "left" ? 44 : placement === "right" ? 166 : 105
  const y = placement === "top" ? 43 : placement === "middle" ? 136 : 244
  const fade = placement === "top"
    ? `<rect width="640" height="140" fill="url(#topFade)"/>`
    : placement === "middle"
      ? `<rect y="112" width="640" height="140" fill="${background}" opacity=".82"/>`
      : `<rect y="205" width="640" height="155" fill="url(#bottomFade)"/>`
  let caption
  if (entry.name === "Word Highlight Captions") {
    const inactive = color(guide, "Inactive word", "#F1F4F8")
    const chip = row(guide, "Active word").match(/#[0-9a-fA-F]{6}/g) ?? ["#18160D", "#F9D85F"]
    const plate = color(guide, "Phrase plate", "#111827")
    caption = `<rect x="105" y="244" width="430" height="86" rx="4" fill="${plate}"/>
      <text x="126" y="302" fill="${inactive}" font-family="Verdana" font-size="42" font-weight="700">Bắt</text>
      <rect x="230" y="261" width="96" height="52" fill="${chip[1]}"/>
      <text x="236" y="302" fill="${chip[0]}" font-family="Verdana" font-size="42" font-weight="700">đầu</text>
      <text x="342" y="302" fill="${inactive}" font-family="Verdana" font-size="42" font-weight="700">từ đây.</text>`
  } else if (entry.name === "Speaker Captions") {
    const panel = color(guide, "Caption panel", "#17212B")
    caption = `<rect x="38" y="241" width="270" height="92" fill="${panel}"/><rect x="332" y="241" width="270" height="92" fill="${panel}"/>
      <rect x="38" y="241" width="6" height="92" fill="#80DFC3"/><rect x="332" y="241" width="6" height="92" fill="#A7C7FF"/>
      <text x="54" y="266" fill="#80DFC3" font-family="Verdana" font-size="18" font-weight="700">MAI</text>
      <text x="348" y="266" fill="#A7C7FF" font-family="Verdana" font-size="18" font-weight="700">NAM</text>
      <text x="54" y="311" fill="${speech}" font-family="Verdana" font-size="29" font-weight="700">Mình đi thôi.</text>
      <text x="348" y="311" fill="${speech}" font-family="Verdana" font-size="29" font-weight="700">Đi cùng nhé.</text>`
  } else {
    const label = entry.name === "Archive Dateline"
      ? `<text x="${x + 25}" y="${y + 24}" fill="${accent}" font-family="Courier New" font-size="17" font-weight="700">HÀ NỘI · 1986</text>` : ""
    const textX = /quotation glyph|bracket|status dot/i.test(backingRow) ? x + 63 : x + 23
    const textY = entry.name === "Archive Dateline" ? y + 69 : y + 59
    const fontSize = entry.name === "Archive Dateline" ? 39 : family === "Courier New" ? 41 : 43
    const sample = entry.name === "Clean Captions" ? "Mình đi thôi." : "Giữ nhịp câu."
    const opacity = /outlined text|without.*plate/i.test(backingRow) ? ".75" : ".98"
    const radius = /rounded|bubble|pill|glow/i.test(backingRow) ? 14 : 3
    caption = `<rect x="${x}" y="${y}" width="430" height="86" rx="${radius}" fill="${backing}" opacity="${opacity}"/>
      ${accents(backingRow, x, y, accent)}${label}
      <text x="${textX}" y="${textY}" fill="${speech}" font-family="${family}" font-size="${fontSize}" font-weight="700">${sample}</text>`
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="360" viewBox="0 0 640 360">
    <defs><linearGradient id="bottomFade" x1="0" y1="0" x2="0" y2="1">
      <stop stop-color="${background}" stop-opacity="0"/><stop offset=".45" stop-color="${background}" stop-opacity="1"/>
    </linearGradient><linearGradient id="topFade" x1="0" y1="0" x2="0" y2="1">
      <stop stop-color="${background}" stop-opacity="1"/><stop offset="1" stop-color="${background}" stop-opacity="0"/>
    </linearGradient></defs>${fade}${caption}</svg>`
}

mkdirSync(originals, { recursive: true })
const work = join(tmpdir(), `sframe-caption-thumbnails-${process.pid}`)
mkdirSync(work)
try {
  for (const entry of Object.values(catalog)) {
    const directory = join(root, entry.directory)
    const destination = join(directory, "thumb.webp")
    const source = join(originals, `${entry.directory.split("/").at(-1)}.webp`)
    if (!existsSync(source)) copyFileSync(destination, source)
    const guide = readFileSync(join(directory, "guidance.md"), "utf8")
    const background = `#${execFileSync("magick", [source, "-format", "%[hex:p{10,320}]", "info:"], { encoding: "utf8" }).trim()}`
    const svg = join(work, "overlay.svg")
    const overlayPng = join(work, "overlay.png")
    writeFileSync(svg, svgFor(entry, guide, background))
    execFileSync("rsvg-convert", ["--output", overlayPng, svg])
    execFileSync("magick", [source, overlayPng, "-compose", "over", "-composite", "-quality", "90", destination])
  }
} finally {
  rmSync(work, { recursive: true, force: true })
}
console.log(`Refreshed ${Object.keys(catalog).length} full-frame caption thumbnails at 640 x 360.`)
