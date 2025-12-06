import fs from "fs-extra";
import path from "path";
import {
  generateJavaScriptMongoConnection,
  generateJavaScriptUserModel,
} from "../javascript/mongoSetup.js";
import {
  generateTypeScriptMongoConnection,
  generateTypeScriptUserModel,
} from "../typescript/mongoSetup.js";

export async function generateMongoSetup(projectPath, config) {
  const { language } = config;
  const ext = language === "TypeScript" ? "ts" : "js";

  // Create MongoDB connection file
  const mongoConnectionContent =
    language === "TypeScript"
      ? generateTypeScriptMongoConnection()
      : generateJavaScriptMongoConnection();

  fs.writeFileSync(
    path.join(projectPath, "src/db", `mongodb.${ext}`),
    mongoConnectionContent
  );

  // Create example User model
  const userModelContent =
    language === "TypeScript"
      ? generateTypeScriptUserModel()
      : generateJavaScriptUserModel();

  fs.writeFileSync(
    path.join(projectPath, "src/models", `user.model.${ext}`),
    userModelContent
  );
}
