export function generateTypeScriptIndex(config) {
  const { database, rateLimiting } = config;

  return `import 'dotenv/config';
import express, { Application, Request, Response } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
${rateLimiting ? "import rateLimit from 'express-rate-limit';" : ""}
${database === "MongoDB" ? "import connectDB from './db/mongodb';" : ""}
${database === "Prisma" ? "import prisma from './db/prisma';" : ""}
import routes from './routes';
import { errorHandler } from './middlewares/errorHandler';

const app: Application = express();
const PORT = process.env.PORT || 3000;

// CORS Configuration
const corsOptions = {
  origin: process.env.CORS_ORIGIN || '*',
  credentials: true,
  optionsSuccessStatus: 200,
};

// Security middleware
app.use(helmet());
app.use(cors(corsOptions));

// Logging
app.use(morgan('dev'));

// Body parser
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

${
  rateLimiting
    ? `// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100,
  message: 'Too many requests from this IP, please try again later.'
});
app.use('/api/', limiter);
`
    : ""
}
// Routes
app.use('/api', routes);

// Error handler (must be last)
app.use(errorHandler);

// Start server
const startServer = async (): Promise<void> => {
  try {
${
  database === "MongoDB"
    ? `    // Connect to database
    await connectDB();
    console.log('MongoDB connected');
`
    : ""
}
${
  database === "Prisma"
    ? `    // Connect to Prisma
    await prisma.$connect();
    console.log('Prisma connected');
`
    : ""
}
    app.listen(PORT, () => {
      console.log(\`Server running on port \${PORT}\`);
      console.log(\`Environment: \${process.env.NODE_ENV || 'development'}\`);
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
};

// Handle unhandled promise rejections
process.on('unhandledRejection', (err: Error) => {
  console.error('Unhandled Rejection:', err);
  process.exit(1);
});

// Handle uncaught exceptions
process.on('uncaughtException', (err: Error) => {
  console.error('Uncaught Exception:', err);
  process.exit(1);
});

startServer();
`;
}
