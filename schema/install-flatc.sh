#!/bin/bash
# Install the pinned flatc release binary (Linux x86_64 only), used by CI and the Dockerfile.
# Usage: schema/install-flatc.sh [install-dir]   (default: /usr/local/bin)
# Keep FLATC_VERSION in step with the flatbuffers versions in rust/Cargo.toml and web/package.json.
set -euo pipefail

FLATC_VERSION=25.9.23
FLATC_SHA256=de0c6ad114a5a686ecf64322528c602c7d4512446a93f290f54f00ee5abea487
DEST="${1:-/usr/local/bin}"

tmp="$(mktemp -d)"
trap 'rm -rf "$tmp"' EXIT
curl -fsSL -o "$tmp/flatc.zip" \
  "https://github.com/google/flatbuffers/releases/download/v${FLATC_VERSION}/Linux.flatc.binary.g++-13.zip"
echo "${FLATC_SHA256}  $tmp/flatc.zip" | sha256sum -c -
unzip -q "$tmp/flatc.zip" -d "$tmp"
install -m 0755 "$tmp/flatc" "$DEST/flatc"
"$DEST/flatc" --version
