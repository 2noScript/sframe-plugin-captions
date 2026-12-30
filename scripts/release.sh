#!/usr/bin/env bash
# Synced by SFrame's plugins:sync command. Run from the plugin repository.
set -euo pipefail
[[ "$GITHUB_REF" == refs/heads/main && "$(git rev-parse HEAD)" == "$GITHUB_SHA" ]]
work=$(mktemp -d "$RUNNER_TEMP/plugin-release.XXXXXXXX")
trap 'rm -rf "$work"' EXIT
git show "$GITHUB_SHA:plugin.json" > "$work/source.json"
version=$(jq -er '.version | strings' "$work/source.json")
id=$(jq -er '.id | strings' "$work/source.json")
name=$(jq -er '.name | strings' "$work/source.json")
number='(0|[1-9][0-9]*)'
identifier="($number|[0-9]*[A-Za-z-][0-9A-Za-z-]*)"
segment='[a-z0-9]([a-z0-9-]*[a-z0-9])?'
[[ "$version" =~ ^$number\.$number\.$number(-$identifier(\.$identifier)*)?$ ]]
[[ "$id" =~ ^$segment(\.$segment)+$ && -n "$name" ]]
[[ "$(jq -er '.repository' "$work/source.json")" == "$GITHUB_SERVER_URL/$GITHUB_REPOSITORY" ]]
jq -e '.manifest_version == 2 and .api_version == 1 and (.requires | type == "array")
  and (.items | type == "array" and length > 0)
  and (.kind | IN("clip_pack","comp_pack","captions_pack","skills_pack","characters_pack"))' "$work/source.json" >/dev/null
if [[ "$BEFORE_SHA" != 0000000000000000000000000000000000000000 ]]; then
  git cat-file -e "$BEFORE_SHA^{commit}"
  if git cat-file -e "$BEFORE_SHA:plugin.json" 2>/dev/null; then
    previous=$(git show "$BEFORE_SHA:plugin.json" | jq -er '.version | strings')
    if [[ "$previous" == "$version" ]]; then
      echo "Plugin version unchanged ($version)"
      exit 0
    fi
  fi
fi

# Build only from tracked bytes. Refuse links, submodules and archive substitutions.
git ls-tree -r "$GITHUB_SHA" -- plugin.json LICENSE plugins | awk '$1 !~ /^100(644|755)$/ {exit 1}'
mkdir "$work/source" "$work/zip"
git archive "$GITHUB_SHA" -- plugin.json LICENSE plugins | tar -xf - -C "$work/source"
cmp "$work/source.json" "$work/source/plugin.json"
node scripts/plugin-manifest.mjs "$work/source" > "$work/plugin.json"

# The tag gets one child commit. The main checkout and its index stay untouched.
tag="v$version"
ref="refs/tags/$tag"
release=$(
  set -e
  export GIT_INDEX_FILE="$work/index"
  git read-tree "$GITHUB_SHA"
  blob=$(git hash-object -w "$work/plugin.json")
  git update-index --add --cacheinfo "100644,$blob,plugin.json"
  tree=$(git write-tree)
  export GIT_AUTHOR_NAME="github-actions[bot]" GIT_COMMITTER_NAME="github-actions[bot]"
  export GIT_AUTHOR_EMAIL="41898282+github-actions[bot]@users.noreply.github.com"
  export GIT_COMMITTER_EMAIL="$GIT_AUTHOR_EMAIL"
  stamp=$(git show -s --format=%cI "$GITHUB_SHA")
  export GIT_AUTHOR_DATE="$stamp" GIT_COMMITTER_DATE="$stamp"
  git commit-tree "$tree" -p "$GITHUB_SHA" -m "Release $id $tag"
)
asset="$work/$id-$version.zip"
git archive --format=zip --output="$asset" "$release" -- plugin.json LICENSE plugins
unzip -q "$asset" -d "$work/zip"
cmp "$work/plugin.json" "$work/zip/plugin.json"
diff -qr "$work/source/plugins" "$work/zip/plugins"
cmp "$work/source/LICENSE" "$work/zip/LICENSE"

if git show-ref --verify --quiet "$ref"; then
  [[ "$(git rev-parse "$ref^{commit}")" == "$release" ]] || { echo "Conflicting tag $tag" >&2; exit 1; }
else
  git push origin "$release:$ref"
fi
publish=(gh release create "$tag" --repo "$GITHUB_REPOSITORY" --verify-tag --title "$name $version")
if [[ "$version" == *-* ]]; then publish+=(--prerelease); fi
"${publish[@]}" "$asset" --notes "SFrame $name $version"
