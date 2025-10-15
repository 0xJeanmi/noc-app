# 📡 NOC - Network Operations Center

A robust monitoring system built with **TypeScript** and **Clean Architecture** principles to monitor endpoints, track service health, and maintain comprehensive logging with automatic email notifications.

## ✨ Features

- 🔍 **Endpoint Monitoring** - Automated health checks for URLs and services
- 📊 **Multi-Level Logging** - Categorized logging system (Low, Medium, High severity)
- 📧 **Email Notifications** - Automatic alerts with log attachments on critical events
- 🗄️ **Dual Database Support** - MongoDB for logs and PostgreSQL for relational data
- ⏰ **Scheduled Tasks** - Cron-based monitoring jobs
- 🏗️ **Clean Architecture** - Separation of concerns with Domain, Use Cases, and Infrastructure layers
- ✅ **Comprehensive Testing** - Unit and integration tests with Jest
- 🐳 **Docker Ready** - Containerized databases for easy deployment

## 🏛️ Architecture

This project follows **Clean Architecture** principles:

```
src/
├── domain/              # Business logic & entities
│   ├── entities/        # Core business entities
│   ├── repository/      # Repository interfaces
│   └── use-cases/       # Application business rules
├── infrastructure/      # External dependencies
│   ├── data-sources/    # Database implementations
│   └── repositories/    # Repository implementations
├── presentation/        # Entry points & delivery mechanisms
│   ├── cron/           # Scheduled tasks
│   ├── email/          # Email service
│   └── server.ts       # Application server
└── config/             # Configuration & plugins
```

## 🚀 Getting Started

### Prerequisites

- **Node.js** >= 18.x
- **Docker** & Docker Compose
- **npm** or **yarn**

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/0xJeanmi/noc-app.git
   cd noc-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   
   Create a `.env` file in the root directory:
   ```env
   # Application
   PROD=false
   PORT=3000

   # Email Configuration
   MAILER_EMAIL=your-email@gmail.com
   MAILER_SECRET=your-app-password
   MAILER_PROVIDER=gmail

   # MongoDB Configuration
   MONGO_URL=mongodb://your-user:your-password@localhost:27017/
   MONGO_DB_NAME=NOC
   MONGO_USER=your-user
   MONGO_PASS=your-password

   # PostgreSQL Configuration (optional)
   POSTGRES_USER=postgres
   POSTGRES_DB=NOC
   POSTGRES_PASS=postgres
   ```

4. **Start the databases with Docker**
   ```bash
   docker compose up -d
   ```

5. **Run database migrations** (if using Prisma)
   ```bash
   npx prisma migrate dev
   ```

6. **Start the application**
   ```bash
   # Development mode with auto-reload
   npm run dev

   # Production build
   npm run build
   npm start
   ```

## 🧪 Testing

This project includes comprehensive testing setup with Jest.

### Test Environment Setup

1. **Create `.env.test` file** for test environment:
   ```env
   PROD=false
   PORT=3000

   MAILER_EMAIL=test@gmail.com
   MAILER_SECRET=test-password
   MAILER_PROVIDER=gmail

   MONGO_URL=mongodb://test-user:test-password@localhost:27017/
   MONGO_DB_NAME=NOC-TEST
   MONGO_USER=test-user
   MONGO_PASS=test-password

   POSTGRES_USER=postgres
   POSTGRES_DB=NOC-TEST
   POSTGRES_PASS=postgres
   ```

2. **Start test databases**
   ```bash
   npm run docker:test
   ```
   This will start isolated Docker containers for testing on the default ports.

3. **Run tests**
   ```bash
   # Run all tests
   npm test

   # Watch mode for development
   npm run test:watch

   # Generate coverage report
   npm run test:coverage
   ```

### Test Structure

- **Unit Tests**: Located alongside source files (e.g., `*.test.ts`)
- **Coverage Reports**: Generated in the `coverage/` directory
- **Test Configuration**: `jest.config.ts`

## 📦 Available Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start development server with auto-reload |
| `npm run build` | Compile TypeScript to JavaScript |
| `npm start` | Run production build |
| `npm test` | Run test suite |
| `npm run test:watch` | Run tests in watch mode |
| `npm run test:coverage` | Generate test coverage report |
| `npm run docker:test` | Start test databases |

## 🗄️ Database Configuration

### MongoDB

The application uses MongoDB to store logs with different severity levels:

- **Low**: Successful operations and general information
- **Medium**: Warnings and non-critical issues
- **High**: Errors and critical failures

Logs are stored in the following structure:
```
logs/
├── all-logs.log      # All log entries
├── low.log           # Low severity logs
├── medium.log        # Medium severity logs
└── high.log          # High severity logs
```

### PostgreSQL

PostgreSQL can be used for additional relational data storage (configured via Prisma).

### Docker Compose

Two Docker Compose configurations are provided:

- **`docker-compose.yml`**: Production databases
- **`docker-compose.test.yml`**: Isolated test databases

## 📧 Email Notifications

The system can send automatic email notifications with log attachments when critical events occur.

Configure email settings in your `.env` file:
- For **Gmail**: Enable 2FA and generate an [App Password](https://support.google.com/accounts/answer/185833)
- For other providers: Configure SMTP settings accordingly

## 🔄 Monitoring

The application uses cron jobs to periodically check configured endpoints:

- Configurable check intervals
- Automatic logging of success/failure
- Email alerts on service failures
- Historical data tracking

## 📝 License

ISC

## 🤝 Contributing

Please add more tests as required.
Contributions, issues, and feature requests are welcome!

## 👨‍💻 Author

0xJeanmi

---

Built with ❤️ using TypeScript, Clean Architecture, and Node.js

