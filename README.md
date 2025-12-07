# Shortly - URL Shortener

A modern URL shortener application built with clean architecture principles, featuring a TypeScript backend built on Bun runtime with Elysia framework and a Vue 3 frontend.

## 🚀 Features

- **URL Shortening**: Convert long URLs into short, memorable links
- **Redirect Service**: Instant redirects from short URLs to original URLs
- **Clean Architecture**: Backend follows Clean Architecture patterns
- **Rate Limiting**: Built-in rate limiting to prevent abuse
- **API Documentation**: Auto-generated Swagger/OpenAPI documentation
- **Modern Tech Stack**: TypeScript, Elysia, Vue 3, Pinia, Tailwind CSS
- **Responsive Design**: Mobile-friendly frontend interface

## 📁 Project Structure

```
shortly/
├── apps/
│   ├── backend/          # Bun runtime with Elysia framework
│   └── frontend/         # Vue 3 frontend application
├── docs/                 # Project documentation
└── README.md
```

## 🛠 Tech Stack

### Backend
- **Runtime**: Bun
- **Framework**: Elysia
- **Language**: TypeScript
- **Database**: PostgreSQL with Drizzle ORM
- **Cache**: Redis
- **Architecture**: Clean Architecture (Domain, Application, Infrastructure, Presentation)

### Frontend
- **Framework**: Vue 3 with Composition API
- **Build Tool**: Vite
- **Language**: TypeScript
- **State Management**: Pinia
- **Styling**: Tailwind CSS
- **UI Components**: Custom component library
- **Notifications**: vue-sonner

## 🚀 Getting Started

### Prerequisites

- **Bun** runtime installed (`curl -fsSL https://bun.sh/install | bash`)
- **PostgreSQL** database
- **Redis** (optional, for caching)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/Akmalfauzi/shortly.git
   cd shortly
   ```

2. **Install dependencies**
   ```bash
   bun install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   # Edit .env with your configuration
   ```

4. **Set up the database**
   ```bash
   # Run database migrations
   cd apps/backend
   bun run db:migrate
   ```

### Development

1. **Start the backend server**
   ```bash
   cd apps/backend
   bun run dev
   ```
   The backend will be available at `http://localhost:3000`

2. **Start the frontend development server**
   ```bash
   cd apps/frontend
   npm run dev
   ```
   The frontend will be available at `http://localhost:5173`

### Production Build

1. **Build the frontend**
   ```bash
   cd apps/frontend
   npm run build
   ```

2. **Start the production backend**
   ```bash
   cd apps/backend
   bun run build
   bun dist/main.js
   ```

## 📚 API Documentation

Once the backend is running, visit the Swagger UI at:
```
http://localhost:3000/docs
```

### Main Endpoints

- **POST** `/api/v1/urls` - Create a short URL
- **GET** `/{shortCode}` - Redirect to original URL

## ⚙️ Configuration

### Environment Variables

#### Backend (`.env`)
```bash
# Application Configuration
NODE_ENV=development
PORT=3000

# Database
DATABASE_URL=postgresql://user:password@localhost:5432/shortly

# Redis (optional)
# REDIS_URL=redis://localhost:6379

# API Configuration
BASE_URL=http://localhost:3000
API_VERSION=v1
SWAGGER_PATH=/docs

# CORS Configuration
CORS_ORIGIN=true

# Cache Configuration
CACHE_TTL=3600
```

#### Frontend (`.env`)
```bash
# API Configuration
VITE_API_BASE_URL=http://localhost:3000
VITE_API_PREFIX=/api
VITE_API_VERSION=v1
```

## 🏗 Architecture

### Backend Architecture

The backend follows Clean Architecture principles:

```
src/
├── domain/           # Business logic and entities
├── application/      # Use cases and application logic
├── infrastructure/   # External dependencies (DB, cache, etc.)
├── presentation/     # HTTP layer, controllers, middleware
└── config/          # Configuration and environment
```

### Key Features

- **Dependency Injection**: Proper IoC container management
- **Error Handling**: Centralized error handling with proper HTTP responses
- **Logging**: Structured logging with contextual information
- **Validation**: Input validation using Elysia's type system
- **Rate Limiting**: IP-based rate limiting with configurable limits
- **CORS**: Configurable CORS middleware

## 🔧 Database Management

### Available Commands

```bash
# Generate new migration from schema
bun run db:generate

# Apply migrations to database
bun run db:migrate

# Drop and recreate all tables (complete reset)
bun run db:reset

# Drop tables interactively
bun run db:drop
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Built with [Bun](https://bun.sh) - the fast JavaScript runtime
- Backend powered by [Elysia](https://elysiajs.com) framework
- Frontend built with [Vue 3](https://vuejs.org/)
- UI components styled with [Tailwind CSS](https://tailwindcss.com/)
- Database handled by [Drizzle ORM](https://orm.drizzle.team/)
