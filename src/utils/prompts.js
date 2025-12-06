// User input questions
import inquirer from "inquirer";

async function getProjectConfig() {
  return inquirer.prompt([
    {
      type: "rawlist",
      name: "language",
      message: "Select language:",
      choices: ["JavaScript", "TypeScript"],
      default: 0,
    },
    {
      type: "rawlist",
      name: "database",
      message: "Select database setup:",
      choices: ["None", "MongoDB", "Prisma"],
      default: 0,
    },
    {
      type: "confirm",
      name: "docker",
      message: "Include Docker configuration?",
      default: true,
    },
    {
      type: "confirm",
      name: "rateLimiting",
      message: "Include rate limiting?",
      default: true,
    },
  ]);
}

export { getProjectConfig };
