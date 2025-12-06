// Main create command
import path from "path";
import chalk from "chalk";
import ora from "ora";
import fs from "fs-extra";
import { getProjectConfig } from "../utils/prompts.js";
import { generateProject } from "../utils/fileGenerator.js";
import { installDependencies } from "../utils/installer.js";

async function create(projectName) {
  console.log(chalk.blue(`\nCreating project: ${projectName}\n`));

  // Get user preferences
  const config = await getProjectConfig();

  // Show selected configuration
  console.log(chalk.cyan("\nProject Configuration:"));
  console.log(chalk.white(`  Language: ${config.language}`));
  console.log(chalk.white(`  Database: ${config.database}`));
  console.log(chalk.white(`  Docker: ${config.docker ? "Yes" : "No"}`));
  console.log(
    chalk.white(`  Rate Limiting: ${config.rateLimiting ? "Yes" : "No"}\n`)
  );

  const projectPath = path.join(process.cwd(), projectName);

  // Check if directory exists
  if (fs.existsSync(projectPath)) {
    console.log(chalk.red(`\nDirectory ${projectName} already exists!\n`));
    process.exit(1);
  }

  // Create project directory
  fs.mkdirSync(projectPath);

  // Generate files
  const spinner = ora("Generating project files...").start();
  await generateProject(projectPath, projectName, config);
  spinner.succeed("Project files generated!");

  // Install dependencies
  await installDependencies(projectPath, config);

  console.log(chalk.green(`\nProject ${projectName} created successfully!\n`));
  console.log(chalk.cyan(`Next steps:`));
  console.log(chalk.white(`  cd ${projectName}`));
  console.log(chalk.white(`  npm run dev\n`));
}

export default create;
