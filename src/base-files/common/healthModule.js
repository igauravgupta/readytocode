import fs from "fs-extra";
import path from "path";

export async function generateHealthModule(projectPath, config) {
  const { language } = config;
  const ext = language === "TypeScript" ? "ts" : "js";

  // Create health routes
  const healthRoutesContent =
    language === "TypeScript"
      ? generateTypeScriptHealthRoutes()
      : generateJavaScriptHealthRoutes();

  fs.writeFileSync(
    path.join(projectPath, "src/modules/health", `health.routes.${ext}`),
    healthRoutesContent
  );

  // Create health controller
  const healthControllerContent =
    language === "TypeScript"
      ? generateTypeScriptHealthController()
      : generateJavaScriptHealthController();

  fs.writeFileSync(
    path.join(projectPath, "src/modules/health", `health.controller.${ext}`),
    healthControllerContent
  );

  // Create health service
  const healthServiceContent =
    language === "TypeScript"
      ? generateTypeScriptHealthService()
      : generateJavaScriptHealthService();

  fs.writeFileSync(
    path.join(projectPath, "src/modules/health", `health.service.${ext}`),
    healthServiceContent
  );
}

function generateJavaScriptHealthRoutes() {
  return `import express from 'express';
import HealthController from './health.controller.js';

const router = express.Router();
const healthController = new HealthController();

// Health check route
router.get('/', healthController.checkHealth);

export default router;
`;
}

function generateTypeScriptHealthRoutes() {
  return `import express from 'express';
import HealthController from './health.controller';

const router = express.Router();
const healthController = new HealthController();

// Health check route
router.get('/', healthController.checkHealth);

export default router;
`;
}

function generateJavaScriptHealthController() {
  return `import HealthService from './health.service.js';

class HealthController {
  constructor() {
    this.healthService = new HealthService();
  }

  checkHealth = async (req, res) => {
    try {
      const healthData = await this.healthService.getHealthStatus();
      
      res.status(200).json({
        success: true,
        data: healthData,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        error: 'Health check failed',
        message: error.message,
      });
    }
  };
}

export default HealthController;
`;
}

function generateTypeScriptHealthController() {
  return `import { Request, Response } from 'express';
import HealthService from './health.service';

class HealthController {
  private healthService: HealthService;

  constructor() {
    this.healthService = new HealthService();
  }

  checkHealth = async (req: Request, res: Response): Promise<void> => {
    try {
      const healthData = await this.healthService.getHealthStatus();
      
      res.status(200).json({
        success: true,
        data: healthData,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        error: 'Health check failed',
        message: (error as Error).message,
      });
    }
  };
}

export default HealthController;
`;
}

function generateJavaScriptHealthService() {
  return `// Health service

class HealthService {
  async getHealthStatus() {
    const healthInfo = {
      status: 'OK',
      message: 'Server is running smoothly',
      timestamp: new Date().toISOString(),
      uptime: process.uptime(),
      environment: process.env.NODE_ENV || 'development',
      memory: {
        total: Math.round(process.memoryUsage().heapTotal / 1024 / 1024) + ' MB',
        used: Math.round(process.memoryUsage().heapUsed / 1024 / 1024) + ' MB',
      },
    };

    return healthInfo;
  }
}

export default HealthService;
`;
}

function generateTypeScriptHealthService() {
  return `// Health service

interface HealthStatus {
  status: string;
  message: string;
  timestamp: string;
  uptime: number;
  environment: string;
  memory: {
    total: string;
    used: string;
  };
}

class HealthService {
  async getHealthStatus(): Promise<HealthStatus> {
    const healthInfo: HealthStatus = {
      status: 'OK',
      message: 'Server is running smoothly',
      timestamp: new Date().toISOString(),
      uptime: process.uptime(),
      environment: process.env.NODE_ENV || 'development',
      memory: {
        total: Math.round(process.memoryUsage().heapTotal / 1024 / 1024) + ' MB',
        used: Math.round(process.memoryUsage().heapUsed / 1024 / 1024) + ' MB',
      },
    };

    return healthInfo;
  }
}

export default HealthService;
`;
}
