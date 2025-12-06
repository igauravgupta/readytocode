import fs from "fs-extra";
import path from "path";

export async function generateRoutes(projectPath, config) {
  const { language } = config;
  const ext = language === "TypeScript" ? "ts" : "js";

  const routesContent =
    language === "TypeScript"
      ? generateTypeScriptRoutes()
      : generateJavaScriptRoutes();

  fs.writeFileSync(
    path.join(projectPath, "src", `routes.${ext}`),
    routesContent
  );
}

function generateJavaScriptRoutes() {
  return `import express from 'express';
import healthRoutes from './modules/health/health.routes.js';
// Import other module routes here

const router = express.Router();

// Module routes
router.use('/health', healthRoutes);
// Add other module routes here
// router.use('/auth', authRoutes);
// router.use('/users', userRoutes);

export default router;
`;
}

function generateTypeScriptRoutes() {
  return `import express from 'express';
import healthRoutes from './modules/health/health.routes';
// Import other module routes here

const router = express.Router();

// Module routes
router.use('/health', healthRoutes);
// Add other module routes here
// router.use('/auth', authRoutes);
// router.use('/users', userRoutes);

export default router;
`;
}
