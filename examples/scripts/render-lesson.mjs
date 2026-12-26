// usage: node scripts/render-lesson.mjs <name> [voice.mp3]
// Renders a lesson, then adds key and click sounds (plus your voice, if given). Needs Python (numpy, soundfile) and ffmpeg.
import {execFileSync} from "node:child_process";
import {mkdirSync} from "node:fs";
const [name, voice = "none"] = process.argv.slice(2);
const run = (cmd, args) => execFileSync(cmd, args, {stdio: "inherit", shell: process.platform === "win32"});
mkdirSync("out", {recursive: true});
run("node", ["scripts/copy-fonts.mjs"]);
const browser = process.env.BROWSER_BIN ? [`--browser-executable=${process.env.BROWSER_BIN}`] : [];
run("npx", ["remotion", "render", "src/index.ts", name, `out/${name}-silent.mp4`, "--muted", "--crf", "18", ...browser]);
run(process.platform === "win32" ? "python" : "python3",
  ["../vscode-coding-tutorial-video/scripts/mix.py", `src/lessons/${name}.json`, voice, `out/${name}.wav`]);
run("ffmpeg", ["-v", "error", "-y", "-i", `out/${name}-silent.mp4`, "-i", `out/${name}.wav`,
  "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", "-shortest", `out/${name}.mp4`]);
