import fs from "fs-extra";
import path from "path";

export async function generateGitignore(projectPath) {
  const gitignoreContent = `# Dependencies
node_modules/
package-lock.json
yarn.lock

# Environment variables
.env
.env.local

# Build output
dist/
build/

# Logs
logs/
*.log
npm-debug.log*
yarn-debug.log*

# OS files
.DS_Store
Thumbs.db

# IDE
.vscode/
.idea/
*.swp
*.swo

# Testing
coverage/
.nyc_output/

# Prisma
prisma/*.db
prisma/*.db-journal
`;

  fs.writeFileSync(path.join(projectPath, ".gitignore"), gitignoreContent);
}
