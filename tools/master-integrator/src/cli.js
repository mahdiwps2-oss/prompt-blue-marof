#!/usr/bin/env node
import fs from "fs";
import path from "path";
import { cyan, green } from "kleur/colors";

const root = process.cwd();
const turbo = path.join(root, "turbo.json");

// Simple integrator: ensure all packages have consistent tsconfig extend
function syncTsconfigs(dir) {
  if (!fs.existsSync(dir)) return;
  for (const entry of fs.readdirSync(dir)) {
    const full = path.join(dir, entry);
    const tsconfig = path.join(full, "tsconfig.json");
    if (fs.existsSync(tsconfig)) {
      const obj = JSON.parse(fs.readFileSync(tsconfig, "utf8"));
      obj.extends = obj.extends || "../../tsconfig.base.json";
      fs.writeFileSync(tsconfig, JSON.stringify(obj, null, 2));
      console.log(green("synced"), tsconfig.replace(root + "/", ""));
    }
  }
}

console.log(cyan("Integrating workspace..."));
if (fs.existsSync(turbo)) {
  const t = JSON.parse(fs.readFileSync(turbo, "utf8"));
  t.pipeline = t.pipeline || {};
  fs.writeFileSync(turbo, JSON.stringify(t, null, 2));
  console.log(green("validated"), "turbo.json");
}

syncTsconfigs(path.join(root, "apps"));
syncTsconfigs(path.join(root, "services"));
syncTsconfigs(path.join(root, "packages"));
console.log(cyan("Done."));

