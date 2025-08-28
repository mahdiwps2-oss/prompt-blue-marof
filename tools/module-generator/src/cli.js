#!/usr/bin/env node
import fs from "fs";
import path from "path";
import minimist from "minimist";
import { green, cyan, gray, red } from "kleur/colors";

const args = minimist(process.argv.slice(2));
const [type, name] = args._;

if (!type || !name) {
  console.log(gray(`Usage:`), `gen <type> <name>`);
  console.log(gray(`Types:`), `service | package`);
  process.exit(1);
}

const cwd = process.cwd();

function write(filePath, content) {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  fs.writeFileSync(filePath, content);
  console.log(green("created"), filePath.replace(cwd + "/", ""));
}

if (type === "service") {
  const base = path.join(cwd, "services", name);
  write(path.join(base, "package.json"), JSON.stringify({
    name: `@services/${name}`,
    private: true,
    version: "0.1.0",
    type: "module",
    main: "dist/index.js",
    scripts: {
      dev: "tsx watch src/index.ts",
      build: "tsc -p tsconfig.json",
      start: "node dist/index.js"
    },
    dependencies: { express: "^4.19.2" },
    devDependencies: { typescript: "^5.6.2", tsx: "^4.19.1" }
  }, null, 2));

  write(path.join(base, "tsconfig.json"), JSON.stringify({
    extends: "../../tsconfig.base.json",
    compilerOptions: { outDir: "dist", rootDir: "src" },
    include: ["src"]
  }, null, 2));

  write(path.join(base, "src", "index.ts"), `import express from 'express';\nconst app = express();\napp.get('/', (_req, res) => res.json({ name: '${name}' }));\napp.listen(0);\n`);
  console.log(cyan("Service created:"), name);
} else if (type === "package") {
  const base = path.join(cwd, "packages", name);
  write(path.join(base, "package.json"), JSON.stringify({
    name: `@repo/${name}`,
    private: true,
    version: "0.1.0",
    type: "module",
    main: "dist/index.js",
    scripts: { build: "tsc -p tsconfig.json" }
  }, null, 2));
  write(path.join(base, "tsconfig.json"), JSON.stringify({
    extends: "../../tsconfig.base.json",
    compilerOptions: { outDir: "dist", rootDir: "src" },
    include: ["src"]
  }, null, 2));
  write(path.join(base, "src", "index.ts"), `export const ${name.replace(/[^a-zA-Z]/g, "")} = () => 'ok';\n`);
  console.log(cyan("Package created:"), name);
} else {
  console.log(red(`Unknown type: ${type}`));
  process.exit(1);
}

