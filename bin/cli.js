#!/usr/bin/env node

import { program } from "commander";
import create from "../src/commands/create.js";

program
  .version("1.0.0")
  .description("Create production-ready Express.js projects");

// Support: npx readytocode create my-app
program
  .command("create <project-name>")
  .description("Create a new Express project")
  .action(create);

// Support: npx readytocode my-app (direct project name)
program.argument("[project-name]", "Project name").action((projectName) => {
  if (projectName) {
    create(projectName);
  }
});

program.parse(process.argv);
