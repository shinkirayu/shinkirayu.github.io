// Turns apps.txt into shortcut icons (runs before the file index is built). Shortcuts it made earlier carry
// "Comment=apps.txt" and are replaced each time, so deleting a line removes its icon.
const { readdirSync, readFileSync, statSync, unlinkSync, writeFileSync, mkdirSync } = require("fs");
const { join } = require("path");

const ROOT = "public/Users/Public";
const MARK = "Comment=apps.txt";

const removeOld = (dir) =>
  readdirSync(dir).forEach((entry) => {
    const path = join(dir, entry);

    if (statSync(path).isDirectory()) removeOld(path);
    else if (entry.endsWith(".url") && readFileSync(path, "utf8").includes(MARK)) unlinkSync(path);
  });

removeOld(ROOT);

readFileSync("apps.txt", "utf8")
  .split(/\r?\n/)
  .map((line) => line.trim())
  .filter((line) => line && !line.startsWith("#"))
  .forEach((line) => {
    const [name, url, icon, folder, tab] = line.split("|").map((part) => part.trim());

    if (!name || !/^https?:\/\//.test(url || "")) {
      throw new Error(`apps.txt: needs "Name | https://..." but got: ${line}`);
    }

    const dir = join(ROOT, folder || "Desktop");

    mkdirSync(dir, { recursive: true });
    writeFileSync(
      join(dir, `${name.replace(/[\\/:*?"<>|]/g, "")}.url`),
      `[InternetShortcut]\nBaseURL=${/new tab/i.test(tab || "") ? "ExternalURL" : "Browser"}\n${MARK}\nIconFile=${icon || "/System/Icons/chromium.webp"}\nURL=${url}\n`
    );
  });
