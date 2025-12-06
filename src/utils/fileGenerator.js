// File creation logic
import fs from "fs-extra";
import path from "path";

// Import all generator functions
import { generatePackageJson } from "../base-files/common/packageJson.js";
import { generateMiddleware } from "../base-files/common/middleware.js";
import { generateRoutes } from "../base-files/common/routes.js";
import { generateIndexFile } from "../base-files/common/index.js";
import { generateHealthModule } from "../base-files/common/healthModule.js";
import { generateUtils } from "../base-files/common/utils.js";
import { generateMongoSetup } from "../db-files/common/mongoSetup.js";
import { generatePrismaSetup } from "../db-files/common/prismaSetup.js";
import { generateDockerFiles } from "../deployment-files/docker.js";
import { generateEnvFile } from "../base-files/common/env.js";
import { generateGitignore } from "../base-files/common/gitignore.js";
import { generateReadme } from "../base-files/common/readme.js";

async function generateProject(projectPath, projectName, config) {
  const { language, database, docker } = config;

  // Create folder structure
  const folders = [
    "src",
    "src/db",
    "src/modules",
    "src/modules/health",
    "src/modules/auth",
    "src/middlewares",
    "src/utils",
    "src/config",
  ];

  // Add models folder only for MongoDB
  if (database === "MongoDB") {
    folders.push("src/models");
  }

  // Add prisma folder if using Prisma
  if (database === "Prisma") {
    folders.push("prisma");
    folders.push("prisma/models");
    folders.push("prisma/scripts");
  }

  folders.forEach((folder) => {
    fs.mkdirSync(path.join(projectPath, folder), { recursive: true });
  });

  // Generate base files
  await generatePackageJson(projectPath, projectName, config);
  await generateIndexFile(projectPath, config);
  await generateHealthModule(projectPath, config);
  await generateRoutes(projectPath, config);
  await generateMiddleware(projectPath, config);
  await generateUtils(projectPath, config);

  if (docker) {
    await generateDockerFiles(projectPath, config);
  }

  if (database === "MongoDB") {
    await generateMongoSetup(projectPath, config);
  } else if (database === "Prisma") {
    await generatePrismaSetup(projectPath, config);
  }

  await generateEnvFile(projectPath, config);
  await generateGitignore(projectPath);
  await generateReadme(projectPath, projectName, config);
}

export { generateProject };
