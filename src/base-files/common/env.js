import fs from "fs-extra";
import path from "path";

export async function generateEnvFile(projectPath, config) {
  const { database } = config;

  let envContent = `# Server Configuration
PORT=3000
NODE_ENV=development

# Security
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
JWT_EXPIRE=7d

`;

  if (database === "MongoDB") {
    envContent += `# MongoDB Configuration
MONGODB_URI=mongodb://localhost:27017/myapp

`;
  } else if (database === "Prisma") {
    envContent += `# Database Configuration (Prisma)
DATABASE_URL="postgresql://user:password@localhost:5432/mydb?schema=public"
# For SQLite use: DATABASE_URL="file:./dev.db"
# For MySQL use: DATABASE_URL="mysql://user:password@localhost:3306/mydb"

`;
  }

  envContent += `# CORS
CORS_ORIGIN=http://localhost:3000

# Rate Limiting
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100
`;

  // Create .env file
  fs.writeFileSync(path.join(projectPath, ".env"), envContent);

  // Create .env.example file (without sensitive values)
  const envExampleContent = envContent
    .replace(/JWT_SECRET=.+/, "JWT_SECRET=your-secret-key-here")
    .replace(/password/g, "your-password");

  fs.writeFileSync(path.join(projectPath, ".env.example"), envExampleContent);
}
