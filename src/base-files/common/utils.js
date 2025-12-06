import fs from "fs-extra";
import path from "path";
import {
  generateJavaScriptAPIResponse,
  generateJavaScriptAPIError,
} from "../javascript/utils.js";
import {
  generateTypeScriptAPIResponse,
  generateTypeScriptAPIError,
} from "../typescript/utils.js";

export async function generateUtils(projectPath, config) {
  const { language } = config;
  const ext = language === "TypeScript" ? "ts" : "js";

  const apiResponseContent =
    language === "TypeScript"
      ? generateTypeScriptAPIResponse()
      : generateJavaScriptAPIResponse();

  fs.writeFileSync(
    path.join(projectPath, "src/utils", `apiResponse.${ext}`),
    apiResponseContent
  );

  const apiErrorContent =
    language === "TypeScript"
      ? generateTypeScriptAPIError()
      : generateJavaScriptAPIError();

  fs.writeFileSync(
    path.join(projectPath, "src/utils", `apiError.${ext}`),
    apiErrorContent
  );
}
