import fs from "fs-extra";
import path from "path";
import { generateJavaScriptIndex } from "../javascript/index.js";
import { generateTypeScriptIndex } from "../typescript/index.js";

export async function generateIndexFile(projectPath, config) {
  const { language } = config;
  const ext = language === "TypeScript" ? "ts" : "js";

  const indexContent =
    language === "TypeScript"
      ? generateTypeScriptIndex(config)
      : generateJavaScriptIndex(config);

  fs.writeFileSync(path.join(projectPath, "src", `index.${ext}`), indexContent);
}
