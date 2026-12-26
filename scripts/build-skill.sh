#!/bin/sh
# Copies the template into examples/ (so the two never drift) and rebuilds the .skill file.
set -e
cd "$(dirname "$0")/.."
T=vscode-coding-tutorial-video/assets/template
cp -r "$T/components" examples/src/
cp "$T/Video.tsx" "$T/theme.tsx" "$T/types.ts" examples/src/
rm -f vscode-coding-tutorial-video.skill
zip -qr vscode-coding-tutorial-video.skill vscode-coding-tutorial-video -x "*.DS_Store" "*__pycache__*"
unzip -l vscode-coding-tutorial-video.skill
