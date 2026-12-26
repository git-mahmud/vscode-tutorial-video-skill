# Examples

Four Python lessons in one Remotion project. Each is a single JSON file in `src/lessons/`.

| Composition | Length | Shows |
|---|---|---|
| `assignment` | 29s | retyping a line as `+=`, value flow card |
| `comparison` | 36s | operator cards, four lines of terminal output |
| `conditions` | 61s | indentation, `if`/`else`, skipped code |
| `grading` | 60s | a 10-line `elif` program traced top to bottom |

```bash
npm install
pip install numpy soundfile
npm run studio               # preview
npm run render:comparison    # writes out/comparison.mp4
node scripts/render-lesson.mjs grading voice.mp3   # with your own voice-over
```

Lesson format: [lesson-format.md](../vscode-coding-tutorial-video/references/lesson-format.md).
