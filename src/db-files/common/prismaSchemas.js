export function generatePrismaSchema() {
  return `// This is your Prisma schema file,
// learn more about it in the docs: https://pris.ly/d/prisma-schema

generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql" // Change to "mysql", "sqlite", etc. as needed
  url      = env("DATABASE_URL")
}

// Import model schemas
// Note: Prisma doesn't support file imports natively
// This file serves as the main schema reference
// Run 'node prisma/scripts/build.js' to merge model files

enum Role {
  USER
  ADMIN
}
`;
}

export function generateUserModelSchema() {
  return `// User model schema
// This file will be merged into schema.prisma by the build script

model User {
  id        Int      @id @default(autoincrement())
  email     String   @unique
  name      String?
  password  String
  role      Role     @default(USER)
  isActive  Boolean  @default(true)
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
  posts     Post[]
}
`;
}

export function generatePostModelSchema() {
  return `// Post model schema
// This file will be merged into schema.prisma by the build script

model Post {
  id        Int      @id @default(autoincrement())
  title     String
  content   String?
  published Boolean  @default(false)
  authorId  Int
  author    User     @relation(fields: [authorId], references: [id])
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
}
`;
}

export function generateBuildScript() {
  return `// Script to merge Prisma model files into schema.prisma
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const prismaDir = path.join(__dirname, '..');
const modelsDir = path.join(prismaDir, 'models');
const schemaPath = path.join(prismaDir, 'schema.prisma');

// Read base schema
let baseSchema = \`// This is your Prisma schema file,
// learn more about it in the docs: https://pris.ly/d/prisma-schema

generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql" // Change to "mysql", "sqlite", etc. as needed
  url      = env("DATABASE_URL")
}

// Models are automatically merged from prisma/models/ directory

enum Role {
  USER
  ADMIN
}

\`;

// Read all model files
const modelFiles = fs.readdirSync(modelsDir).filter(file => file.endsWith('.prisma'));

modelFiles.forEach(file => {
  const modelContent = fs.readFileSync(path.join(modelsDir, file), 'utf-8');
  // Extract only model definitions (skip comments)
  const modelLines = modelContent.split('\\n').filter(line => 
    !line.trim().startsWith('//') || line.includes('model ')
  ).join('\\n');
  baseSchema += '\\n' + modelLines;
});

// Write merged schema
fs.writeFileSync(schemaPath, baseSchema);

console.log('Schema merged successfully from', modelFiles.length, 'model files');
`;
}
