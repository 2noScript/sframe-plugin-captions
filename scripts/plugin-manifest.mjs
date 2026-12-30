// Standalone release tool. Synced by SFrame's plugins:sync command.
import { createHash } from "node:crypto"
import { lstatSync, readFileSync, readdirSync } from "node:fs"
import { join, relative } from "node:path"
import { pathToFileURL } from "node:url"

export function releaseManifest(root, manifest) {
  const files = new Map()
  const descriptions = {}
  function include(path) {
    const file = join(root, path)
    const info = lstatSync(file)
    if (!info.isFile() || info.size > 64 << 20 || path.includes("\\")) throw Error("Invalid plugin file " + path)
    const data = readFileSync(file)
    files.set(path, createHash("sha256").update(data).digest("hex"))
    return data
  }
  const license = include("LICENSE")
  if (!license.length || !lstatSync(join(root, "plugins")).isDirectory()) throw Error("Expected LICENSE and plugins")
  const entries = new Set()
  const ids = new Set()
  const directories = new Set()
  for (const item of manifest.items) {
    const match = /^plugins\/([a-z0-9]+(?:-[a-z0-9]+)*)\/([a-zA-Z0-9_.-]+)$/.exec(item.entry)
    if (!match || !/^[0-9]{3}$/.test(item.id) || ids.has(item.id) || entries.has(item.entry))
      throw Error("Invalid or duplicate plugin item " + item.id)
    ids.add(item.id)
    entries.add(item.entry)
    const dir = join(root, "plugins", match[1])
    directories.add(match[1])
    if (!lstatSync(dir).isDirectory()) throw Error("Invalid directory for " + item.id)
    let count = 1
    let size = license.length
    for (const file of readdirSync(dir, { recursive: true, withFileTypes: true })) {
      if (file.isDirectory()) continue
      if (!file.isFile()) throw Error(file.name)
      size += include(relative(root, join(file.parentPath, file.name)).replaceAll("\\", "/")).length
      if (++count > 512 || size > 128 << 20) throw Error("Oversize item " + item.id)
    }
    const required = [match[2], ...Object.values(item.preview ?? {})]
    if (manifest.kind === "clip_pack") required.push("index.html", "style.css", "animation.js")
    if (manifest.kind === "comp_pack") required.push("preview/index.html", "preview/style.css", "preview/animation.js")
    if (manifest.kind === "comp_pack" || manifest.kind === "captions_pack") {
      required.push("thumb.webp", "guidance.md")
      const kind = manifest.kind === "comp_pack" ? "comp_template" : "caption_template"
      if (item.kind !== kind || match[2] !== "guidance.md" ||
          !readFileSync(join(dir, "guidance.md"), "utf8").split(/\r?\n/).includes('id: "' + item.id + '"'))
        throw Error("Invalid template " + item.id)
    }
    if (manifest.kind === "skills_pack" && (item.kind !== "skill" || match[2] !== "SKILL.md"))
      throw Error("Invalid skill " + item.id)
    if (manifest.kind === "characters_pack" && (item.kind !== "character" || match[2] !== "character.json"))
      throw Error("Invalid character " + item.id)
    for (const path of required) {
      if (!files.has("plugins/" + match[1] + "/" + path) || !lstatSync(join(dir, path)).size)
        throw Error("Missing or empty file for " + item.id + ": " + path)
    }
    if (item.entry.endsWith(".md")) {
      const header = readFileSync(join(root, item.entry), "utf8").split("---")[1]
      const description = header?.match(/^description:[ \t]*(.+)$/m)?.[1]?.trim()
      if (description) {
        const value = description.startsWith('"') ? JSON.parse(description) : description
        if (typeof value !== "string" || !value.trim()) throw Error("Invalid description for " + item.id)
        descriptions[item.id] = value
      }
    }
  }
  for (const name of readdirSync(join(root, "plugins"))) {
    if (!directories.has(name)) throw Error("Unlisted plugin directory or file " + name)
  }
  const document = {
    ...manifest,
    ...(Object.keys(descriptions).length ? { descriptions } : {}),
    files: Object.fromEntries([...files.keys()].sort().map(path => [path, files.get(path)])),
  }
  const result = JSON.stringify(document, null, 2) + "\n"
  if (!ids.size || files.size >= 10000 || Buffer.byteLength(result) > 4 << 20)
    throw Error("Plugin exceeds catalog limits")
  return result
}

if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url) {
  const root = process.argv[2]
  const manifest = JSON.parse(readFileSync(join(root, "plugin.json"), "utf8"))
  if ("files" in manifest || "descriptions" in manifest) throw Error("Expected a source manifest")
  process.stdout.write(releaseManifest(root, manifest))
}
