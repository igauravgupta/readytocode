# ReadyToCode 🚀

**The fastest way to generate production-ready Express.js projects with modern best practices.**

[![npm version](https://img.shields.io/npm/v/readytocode.svg)](https://www.npmjs.com/package/readytocode)
[![License: ISC](https://img.shields.io/badge/License-ISC-blue.svg)](https://opensource.org/licenses/ISC)

## ✨ Features

- 🎯 **Interactive CLI** - Simple prompts to configure your project
- 📦 **Zero Config** - Get started immediately with sensible defaults
- 🔧 **JavaScript & TypeScript** - Full support for both languages
- 🗄️ **Database Ready** - MongoDB with Mongoose or Prisma ORM
- 🐳 **Docker Support** - Optional Docker & Docker Compose setup
- 🛡️ **Security First** - Helmet, CORS, and rate limiting built-in
- 📁 **Modular Architecture** - Feature-based folder structure
- 🎨 **Best Practices** - Industry-standard patterns and utilities
- ⚡ **Fast Setup** - Complete project in seconds

## 🚀 Quick Start

Create a new Express project with a single command:

```bash
npx readytocode@latest my-app
```

Or with the explicit create command:

```bash
npx readytocode@latest create my-app
```

Then follow the interactive prompts to configure your project!

## 📋 What You Get

### Project Structure

```
my-app/
├── src/
│   ├── modules/              # Feature modules
│   │   ├── health/          # Health check module
│   │   │   ├── health.routes.js
│   │   │   ├── health.controller.js
│   │   │   └── health.service.js
│   │   └── auth/            # Auth module (ready for implementation)
│   ├── middlewares/         # Custom middlewares
│   │   ├── errorHandler.js
│   │   └── auth.js
│   ├── models/              # MongoDB models (if selected)
│   ├── db/                  # Database configuration
│   ├── utils/               # Utility classes
│   │   ├── apiResponse.js
│   │   └── apiError.js
│   ├── config/              # Config files
│   ├── routes.js            # Main routes aggregator
│   └── index.js             # Application entry point
├── prisma/                  # Prisma setup (if selected)
│   ├── models/              # Individual model files
│   ├── scripts/             # Build scripts
│   └── schema.prisma        # Main schema
├── .env                     # Environment variables
├── .env.example             # Example environment file
├── .gitignore              # Git ignore rules
├── Dockerfile              # Docker configuration (optional)
├── docker-compose.yml      # Docker Compose (optional)
└── package.json            # Dependencies and scripts
```

### Built-in Features

- ✅ Express.js server with async/await error handling
- ✅ Security middleware (Helmet, CORS)
- ✅ Request logging (Morgan)
- ✅ Rate limiting (optional)
- ✅ Database integration (MongoDB/Prisma/None)
- ✅ Modular route architecture
- ✅ Standardized API responses
- ✅ Custom error classes
- ✅ Environment configuration
- ✅ Docker support (optional)

## 🎮 Configuration Options

When you run the CLI, you'll be prompted to choose:

1. **Language**: JavaScript or TypeScript
2. **Database**: None, MongoDB (with Mongoose), or Prisma ORM
3. **Docker**: Include Docker configuration files
4. **Rate Limiting**: Add rate limiting middleware

## 📦 Generated Package Scripts

### JavaScript Projects

```bash
npm start          # Start production server
npm run dev        # Start development server with nodemon
```

### TypeScript Projects

```bash
npm start          # Start production server
npm run dev        # Start development with ts-node
npm run build      # Compile TypeScript to JavaScript
```

### Prisma Projects (Additional)

```bash
npm run prisma:build      # Merge model files into schema.prisma
npm run prisma:generate   # Generate Prisma Client
npm run prisma:migrate    # Run database migrations
npm run prisma:studio     # Open Prisma Studio GUI
```

## 🔧 API Utilities

### APIResponse Class

Standardized success responses:

```javascript
import APIResponse from "./utils/apiResponse.js";

// Success response
APIResponse.success(data, "User created successfully").send(res);

// Created response (201)
APIResponse.created(data, "Resource created").send(res);

// No content response (204)
APIResponse.noContent("Deleted successfully").send(res);
```

### APIError Class

Custom error handling with factory methods:

```javascript
import APIError from "./utils/apiError.js";

// Common HTTP errors
throw APIError.badRequest("Invalid input");
throw APIError.unauthorized("Invalid credentials");
throw APIError.forbidden("Access denied");
throw APIError.notFound("User not found");
throw APIError.conflict("Email already exists");
throw APIError.internal("Server error");
```

## 🗄️ Database Setup

### MongoDB

Automatically generates:

- Connection file with async/await
- User model example with validation
- Pre-configured in main server file

### Prisma

Automatically generates:

- Prisma Client setup
- Modular schema structure (separate model files)
- User and Post model examples
- Build script to merge models
- Migration scripts

## 🐳 Docker Support

Includes:

- Multi-stage Dockerfile for optimized images
- Docker Compose with database services
- .dockerignore file
- Health checks configured

```bash
docker-compose up --build
```

## 🌐 Health Check Endpoint

Every project includes a health check endpoint at `/api/health` that returns:

```json
{
  "success": true,
  "data": {
    "status": "OK",
    "uptime": 123.456,
    "timestamp": "2025-12-06T10:30:00.000Z",
    "environment": "development",
    "memory": {
      "used": "45.2 MB",
      "total": "128.5 MB"
    }
  }
}
```

## 🤝 Contributing

Contributions are welcome! Feel free to open issues or submit pull requests.

## 📄 License

ISC

## 🔗 Links

- [npm Package](https://www.npmjs.com/package/readytocode)
- [GitHub Repository](https://github.com/yourusername/readytocode)
- [Report Issues](https://github.com/yourusername/readytocode/issues)

## 💡 Tips

- Use `npx readytocode@latest` to always get the newest version
- Start with JavaScript if you're new to TypeScript
- Choose "None" for database if building a simple API
- Enable Docker for easy deployment

---

**Built with ❤️ for developers who want to code, not configure.**
