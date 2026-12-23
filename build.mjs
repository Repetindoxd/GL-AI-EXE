import { existsSync, cpSync, readFileSync, writeFileSync } from "node:fs";

const source = existsSync("public/index.html")
  ? "public"
  : "site-gl/public";

const link = "https://github.com/Repetindoxd/GL-AI-EXE/releases/download/GL-AI-setup/GL-AI-0.14.0-Setup.exe";

cpSync(source, "leve/public", { recursive: true });

const page = readFileSync(source + "/index.html", "utf8")
  .replaceAll('download href="GL-AI-0.14.0-Setup.exe"', 'href="' + link + '"');

writeFileSync("leve/public/index.html", page);
