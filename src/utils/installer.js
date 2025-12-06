// npm install logic
import { spawn } from "child_process";
import ora from "ora";
import chalk from "chalk";

export async function installDependencies(projectPath, config) {
  const spinner = ora("Installing dependencies...").start();

  return new Promise((resolve, reject) => {
    const npmInstall = spawn("npm", ["install"], {
      cwd: projectPath,
      stdio: "inherit",
      shell: true,
    });

    npmInstall.on("close", (code) => {
      if (code !== 0) {
        spinner.fail("Failed to install dependencies");
        reject(new Error(`npm install exited with code ${code}`));
      } else {
        spinner.succeed("Dependencies installed successfully!");

        // Run prisma generate if using Prisma
        if (config.database === "Prisma") {
          const prismaSpinner = ora("Setting up Prisma...").start();

          const prismaGenerate = spawn("npm", ["run", "prisma:generate"], {
            cwd: projectPath,
            stdio: "inherit",
            shell: true,
          });

          prismaGenerate.on("close", (prismaCode) => {
            if (prismaCode !== 0) {
              prismaSpinner.warn(
                "Prisma setup completed with warnings. You may need to run 'npm run prisma:generate' manually."
              );
              resolve();
            } else {
              prismaSpinner.succeed("Prisma setup complete!");
              resolve();
            }
          });

          prismaGenerate.on("error", (err) => {
            prismaSpinner.warn(
              "Prisma setup skipped. Run 'npm run prisma:generate' manually."
            );
            console.log(chalk.yellow(`Note: ${err.message}`));
            resolve();
          });
        } else {
          resolve();
        }
      }
    });

    npmInstall.on("error", (err) => {
      spinner.fail("Failed to install dependencies");
      reject(err);
    });
  });
}
