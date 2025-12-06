import fs from "fs-extra";
import path from "path";

export async function generatePackageJson(projectPath, projectName, config) {
  const { language, database, rateLimiting } = config;

  const dependencies = {
    express: "^4.18.2",
    dotenv: "^16.0.3",
    cors: "^2.8.5",
    helmet: "^7.1.0",
    morgan: "^1.10.0",
  };

  if (rateLimiting) {
    dependencies["express-rate-limit"] = "^7.1.5";
  }

  if (database === "MongoDB") {
    dependencies["mongoose"] = "^8.0.3";
  } else if (database === "Prisma") {
    dependencies["@prisma/client"] = "^5.7.1";
  }

  const devDependencies = {
    nodemon: "^3.0.2",
  };

  if (database === "Prisma") {
    devDependencies["prisma"] = "^5.7.1";
  }

  if (language === "TypeScript") {
    devDependencies["typescript"] = "^5.3.3";
    devDependencies["@types/express"] = "^4.17.21";
    devDependencies["@types/node"] = "^20.10.6";
    devDependencies["@types/cors"] = "^2.8.17";
    devDependencies["@types/morgan"] = "^1.9.9";
    devDependencies["ts-node"] = "^10.9.2";
  }

  const packageJson = {
    name: projectName,
    version: "1.0.0",
    description: "Production-ready Express.js application",
    type: "module",
    main: language === "TypeScript" ? "dist/index.js" : "src/index.js",
    scripts: {
      start:
        language === "TypeScript" ? "node dist/index.js" : "node src/index.js",
      dev:
        language === "TypeScript"
          ? "nodemon --exec ts-node src/index.ts"
          : "nodemon src/index.js",
      build:
        language === "TypeScript"
          ? "tsc"
          : "echo 'No build needed for JavaScript'",
    },
    dependencies,
    devDependencies,
  };

  if (database === "Prisma") {
    packageJson.scripts.prisma = "prisma";
    packageJson.scripts["prisma:build"] = "node prisma/scripts/build.js";
    packageJson.scripts["prisma:generate"] =
      "npm run prisma:build && prisma generate";
    packageJson.scripts["prisma:migrate"] =
      "npm run prisma:build && prisma migrate dev";
    packageJson.scripts["prisma:studio"] = "prisma studio";
  }

  fs.writeJsonSync(path.join(projectPath, "package.json"), packageJson, {
    spaces: 2,
  });
}
