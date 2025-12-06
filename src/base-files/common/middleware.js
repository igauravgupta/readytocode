import fs from "fs-extra";
import path from "path";
import { generateJavaScriptErrorHandler, generateJavaScriptAuthMiddleware } from "../javascript/middleware.js";
import { generateTypeScriptErrorHandler, generateTypeScriptAuthMiddleware } from "../typescript/middleware.js";

export async function generateMiddleware(projectPath, config) {
  const { language } = config;
  const ext = language === "TypeScript" ? "ts" : "js";

  const errorHandlerContent =
    language === "TypeScript"
      ? generateTypeScriptErrorHandler()
      : generateJavaScriptErrorHandler();

  fs.writeFileSync(
    path.join(projectPath, "src/middlewares", `errorHandler.${ext}`),
    errorHandlerContent
  );

  // Create auth middleware
  const authMiddlewareContent =
    language === "TypeScript"
      ? generateTypeScriptAuthMiddleware()
      : generateJavaScriptAuthMiddleware();

  fs.writeFileSync(
    path.join(projectPath, "src/middlewares", `auth.${ext}`),
    authMiddlewareContent
  );
}
