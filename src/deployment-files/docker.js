import fs from "fs-extra";
import path from "path";

export async function generateDockerFiles(projectPath, config) {
  const { language, database } = config;

  // Create Dockerfile
  const dockerfileContent = generateDockerfile(language);
  fs.writeFileSync(path.join(projectPath, "Dockerfile"), dockerfileContent);

  // Create .dockerignore
  const dockerignoreContent = generateDockerignore();
  fs.writeFileSync(
    path.join(projectPath, ".dockerignore"),
    dockerignoreContent
  );

  // Create docker-compose.yml
  const dockerComposeContent = generateDockerCompose(database);
  fs.writeFileSync(
    path.join(projectPath, "docker-compose.yml"),
    dockerComposeContent
  );
}

function generateDockerfile(language) {
  const isTypeScript = language === "TypeScript";

  return `FROM node:18-alpine

WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm ci --only=production

# Copy source code
COPY . .

${isTypeScript ? "# Build TypeScript\nRUN npm run build\n" : ""}
# Expose port
EXPOSE 3000

# Start the application
CMD ["npm", "start"]
`;
}

function generateDockerignore() {
  return `node_modules
npm-debug.log
.env
.git
.gitignore
README.md
.vscode
.idea
dist
coverage
.DS_Store
`;
}

function generateDockerCompose(database) {
  let services = `version: '3.8'

services:
  app:
    build: .
    ports:
      - "3000:3000"
    environment:
      - NODE_ENV=production
      - PORT=3000
`;

  if (database === "MongoDB") {
    services += `      - MONGODB_URI=mongodb://mongo:27017/myapp
    depends_on:
      - mongo
    networks:
      - app-network

  mongo:
    image: mongo:latest
    ports:
      - "27017:27017"
    volumes:
      - mongo-data:/data/db
    networks:
      - app-network

networks:
  app-network:
    driver: bridge

volumes:
  mongo-data:
`;
  } else if (database === "Prisma") {
    services += `      - DATABASE_URL=postgresql://postgres:password@postgres:5432/myapp
    depends_on:
      - postgres
    networks:
      - app-network

  postgres:
    image: postgres:15-alpine
    ports:
      - "5432:5432"
    environment:
      - POSTGRES_USER=postgres
      - POSTGRES_PASSWORD=password
      - POSTGRES_DB=myapp
    volumes:
      - postgres-data:/var/lib/postgresql/data
    networks:
      - app-network

networks:
  app-network:
    driver: bridge

volumes:
  postgres-data:
`;
  } else {
    services += `    networks:
      - app-network

networks:
  app-network:
    driver: bridge
`;
  }

  return services;
}
