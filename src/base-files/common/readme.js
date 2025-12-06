import fs from "fs-extra";
import path from "path";

export async function generateReadme(projectPath, projectName, config) {
  const { language, database, docker, rateLimiting } = config;

  const readmeContent = `# ${projectName}

Production-ready Express.js REST API built with ${language} and modern best practices.

## Features

- ✅ **${language}** - Full ${language} support with type safety${
    language === "TypeScript" ? "" : ""
  }
- ✅ **Express.js** - Fast, unopinionated web framework
- ✅ **Modular Architecture** - Feature-based module structure
- ✅ **Security** - Helmet, CORS, and authentication middleware
- ✅ **Logging** - Morgan for HTTP request logging
${rateLimiting ? "- ✅ **Rate Limiting** - Protection against abuse\n" : ""}${
    database !== "None"
      ? `- ✅ **${database} Database** - Integrated ${database} for data persistence\n`
      : ""
  }${
    docker ? "- ✅ **Docker Support** - Containerization ready\n" : ""
  }- ✅ **Environment Config** - Secure environment variable management
- ✅ **Error Handling** - Centralized error handling with custom API errors
- ✅ **API Utilities** - Standardized API response and error classes
- ✅ **ES Modules** - Modern ESM (import/export) syntax

## Prerequisites

- Node.js (v18 or higher)
- npm or yarn
${database === "MongoDB" ? "- MongoDB\n" : ""}${
    database === "Prisma"
      ? "- PostgreSQL/MySQL/SQLite (depending on your Prisma configuration)\n"
      : ""
  }
## Installation

1. Clone the repository:
\`\`\`bash
git clone <your-repo-url>
cd ${projectName}
\`\`\`

2. Install dependencies:
\`\`\`bash
npm install
\`\`\`

3. Set up environment variables:
\`\`\`bash
cp .env.example .env
\`\`\`

Edit \`.env\` with your configuration.

${
  database === "Prisma"
    ? `4. Set up Prisma:
\`\`\`bash
npm run prisma:migrate
npm run prisma:generate
\`\`\`
`
    : ""
}
## Development

Start the development server:
\`\`\`bash
npm run dev
\`\`\`

The server will start on \`http://localhost:3000\`

## Production

${
  language === "TypeScript"
    ? "Build the project:\n```bash\nnpm run build\n```\n\n"
    : ""
}Start the production server:
\`\`\`bash
npm start
\`\`\`

${
  docker
    ? `## Docker

Build and run with Docker:
\`\`\`bash
docker-compose up --build
\`\`\`

Stop the containers:
\`\`\`bash
docker-compose down
\`\`\`
`
    : ""
}
## API Endpoints

### Health Module
- **GET** \`/api/health\` - Server health check with system information

### Authentication Module (Example)
- **POST** \`/api/auth/register\` - Register new user
- **POST** \`/api/auth/login\` - User login
- **POST** \`/api/auth/logout\` - User logout
- **GET** \`/api/auth/me\` - Get current user

### Users Module (Example)
- **GET** \`/api/users\` - Get all users
- **GET** \`/api/users/:id\` - Get user by ID
- **PUT** \`/api/users/:id\` - Update user
- **DELETE** \`/api/users/:id\` - Delete user

## Project Structure

\`\`\`
${projectName}/
├── src/
│   ├── modules/           # Feature modules
│   │   ├── health/        # Health check module
│   │   │   ├── health.routes.${language === "TypeScript" ? "ts" : "js"}
│   │   │   ├── health.controller.${language === "TypeScript" ? "ts" : "js"}
│   │   │   └── health.service.${language === "TypeScript" ? "ts" : "js"}
│   │   └── auth/          # Authentication module (add your implementation)
│   ├── middlewares/       # Custom middlewares
│   │   ├── errorHandler.${language === "TypeScript" ? "ts" : "js"}
│   │   └── auth.${language === "TypeScript" ? "ts" : "js"}
${
  database === "MongoDB"
    ? `│   ├── models/            # Mongoose models
│   │   └── user.model.${language === "TypeScript" ? "ts" : "js"}\n`
    : ""
}│   ├── db/                # Database configuration
│   │   └── ${
    database === "MongoDB"
      ? "mongodb"
      : database === "Prisma"
      ? "prisma"
      : "connection"
  }.${language === "TypeScript" ? "ts" : "js"}
│   ├── utils/             # Utility classes
│   │   ├── apiResponse.${language === "TypeScript" ? "ts" : "js"}
│   │   └── apiError.${language === "TypeScript" ? "ts" : "js"}
│   ├── config/            # Configuration files
│   ├── routes.${
    language === "TypeScript" ? "ts" : "js"
  }          # Main routes aggregator
│   └── index.${
    language === "TypeScript" ? "ts" : "js"
  }           # Application entry point
${
  database === "Prisma"
    ? `├── prisma/
│   └── schema.prisma      # Prisma database schema\n`
    : ""
}├── .env                   # Environment variables (not in git)
├── .env.example           # Example environment variables
├── .gitignore             # Git ignore rules
${
  docker
    ? `├── Dockerfile             # Docker image configuration
├── docker-compose.yml     # Docker Compose services
├── .dockerignore          # Docker ignore rules\n`
    : ""
}├── package.json           # Dependencies and scripts
${
  language === "TypeScript"
    ? "├── tsconfig.json          # TypeScript configuration\n"
    : ""
}└── README.md              # This file
\`\`\`

## Environment Variables

See \`.env.example\` for all available environment variables.

## Scripts

- \`npm start\` - Start production server
- \`npm run dev\` - Start development server with nodemon
${
  language === "TypeScript"
    ? "- `npm run build` - Compile TypeScript to JavaScript\n- `npm run type-check` - Check TypeScript types\n"
    : ""
}${
    database === "Prisma"
      ? "- `npm run prisma:migrate` - Run database migrations\n- `npm run prisma:generate` - Generate Prisma Client\n- `npm run prisma:studio` - Open Prisma Studio GUI\n"
      : ""
  }
## Architecture

This project follows a **modular architecture** where each feature is organized into self-contained modules:

### Module Structure
Each module contains:
- **routes** - API endpoint definitions
- **controller** - Request/response handling logic
- **service** - Business logic and data operations

### Utilities
- **APIResponse** - Standardized success responses with methods like \`success()\`, \`created()\`, \`noContent()\`
- **APIError** - Custom error class with static methods for common HTTP errors (\`badRequest()\`, \`unauthorized()\`, \`notFound()\`, etc.)

### Example Usage
\`\`\`${language === "TypeScript" ? "typescript" : "javascript"}
// In your controller
import APIResponse from '../utils/apiResponse.${
    language === "TypeScript" ? "ts" : "js"
  }';
import APIError from '../utils/apiError.${
    language === "TypeScript" ? "ts" : "js"
  }';

// Success response
const data = { user: { id: 1, name: 'John' } };
APIResponse.success(data, 'User retrieved successfully').send(res);

// Error handling
throw APIError.notFound('User not found');
\`\`\`
## Contributing

1. Fork the repository
2. Create your feature branch (\`git checkout -b feature/amazing-feature\`)
3. Commit your changes (\`git commit -m 'Add some amazing feature'\`)
4. Push to the branch (\`git push origin feature/amazing-feature\`)
5. Open a Pull Request

## License

This project is licensed under the MIT License.

## Author

Your Name

## Support

For support, email your-email@example.com or open an issue in the repository.
`;

  fs.writeFileSync(path.join(projectPath, "README.md"), readmeContent);
}
