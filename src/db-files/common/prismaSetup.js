import fs from "fs-extra";
import path from "path";
import { generateJavaScriptPrismaClient } from "../javascript/prismaSetup.js";
import { generateTypeScriptPrismaClient } from "../typescript/prismaSetup.js";
import {
  generatePrismaSchema,
  generateUserModelSchema,
  generatePostModelSchema,
  generateBuildScript,
} from "./prismaSchemas.js";

export async function generatePrismaSetup(projectPath, config) {
  const { language } = config;
  const ext = language === "TypeScript" ? "ts" : "js";

  // Create Prisma client file
  const prismaClientContent =
    language === "TypeScript"
      ? generateTypeScriptPrismaClient()
      : generateJavaScriptPrismaClient();

  fs.writeFileSync(
    path.join(projectPath, "src/db", `prisma.${ext}`),
    prismaClientContent
  );

  // Create main Prisma schema file
  const prismaSchemaContent = generatePrismaSchema();

  fs.writeFileSync(
    path.join(projectPath, "prisma", "schema.prisma"),
    prismaSchemaContent
  );

  // Create User model schema
  const userModelContent = generateUserModelSchema();

  fs.writeFileSync(
    path.join(projectPath, "prisma/models", "user.prisma"),
    userModelContent
  );

  // Create Post model schema
  const postModelContent = generatePostModelSchema();

  fs.writeFileSync(
    path.join(projectPath, "prisma/models", "post.prisma"),
    postModelContent
  );

  // Create build script
  const buildScriptContent = generateBuildScript();

  fs.writeFileSync(
    path.join(projectPath, "prisma/scripts", "build.js"),
    buildScriptContent
  );
}
