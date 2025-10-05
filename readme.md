# Quiz App - Verto Hiring Challenge

A robust and scalable Quiz Application built with Node.js, Express, and MongoDB following industry best practices and RESTful API standards.

## 🚀 Features

- **Clean Architecture**: Well-organized code structure with separation of concerns
- **Version-wise Routing**: API versioning for backward compatibility
- **Environment Validation**: Secure environment variable handling using `envalid` and `dotenv`
- **Layered Architecture**: Routes → Controllers → Services pattern
- **Graceful Shutdown**: Proper server shutdown handling for zero-downtime deployments
- **Centralized Imports**: Organized imports from `config`, `utils`, and `middlewares`
- **Request Validation**: JOI library integration for robust input validation
- **Global Error Handler**: Centralized error handling across the application
- **Code Quality**: Prettier configuration for consistent code formatting
- **Security**: Helmet, HPP, CORS, and Rate Limiting middleware
- **API Documentation**: Interactive Swagger UI documentation
- **RESTful Standards**: Follows REST principles with appropriate HTTP status codes

## 📋 Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose ODM
- **Validation**: JOI
- **Documentation**: Swagger UI
- **Security**: Helmet, HPP, CORS
- **Environment**: dotenv, envalid
- **Code Quality**: Prettier

## 📁 Folder Structure

```
src/
├── config/          # Configuration files and environment setup
├── controllers/     # Request handlers
├── models/          # Mongoose schemas and models
├── routes/          # API route definitions
├── services/        # Business logic layer
├── utils/           # Helper functions and utilities
├── validators/      # JOI validation schemas
├── middlewares/     # Custom middleware functions
├── app.js           # Express app configuration
└── server.js        # Server entry point
```

## 🔧 Installation

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd quiz-app
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Configure environment variables**

   Create a `.env` file in the root directory:

   ```env
   PORT=3000
   NODE_ENV=development
   MONGODB_URI=mongodb://localhost:27017/quiz-app
   # Add other required environment variables
   ```

4. **Start the application**

   ```bash
   # Development
   npm run dev

   # Production
   npm start
   ```

## 📚 API Documentation

Access the interactive Swagger documentation at:

```
http://localhost:3000/api-docs/
```

## 🔐 Security Features

- **Helmet**: Sets security-related HTTP headers
- **HPP**: Protects against HTTP Parameter Pollution attacks
- **CORS**: Configured Cross-Origin Resource Sharing
- **Rate Limiting**: Prevents abuse and DDoS attacks

## 🛣️ API Endpoints

### Health Check

```
GET /ping
```

Returns a simple pong response to verify server status.

### API Routes

All API endpoints are prefixed with `/api` and include version routing.

```
/api/v1/...
```

## 🔄 Request/Response Flow

```
Request → Rate Limiter → Security Middleware → Routes → Controllers → Services → Models → Database
```

## ⚡ Middleware Stack

1. **helmet()** - Security headers
2. **hpp()** - Parameter pollution protection
3. **cors()** - Cross-origin resource sharing
4. **rateLimiter** - Request rate limiting
5. **express.json()** - JSON body parser
6. **notFound** - 404 handler
7. **globalErrorHandler** - Centralized error handling

## 🎯 HTTP Status Codes

The application uses semantic HTTP status codes:

- `200` - OK
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `404` - Not Found
- `500` - Internal Server Error

## 🧹 Code Quality

- **Prettier**: Configured for consistent code formatting
- **Clean Code Principles**: Followed throughout the codebase
- **Centralized Error Handling**: Single source of truth for error responses

## 🚦 Graceful Shutdown

The application handles SIGTERM and SIGINT signals to:

- Close database connections
- Complete pending requests
- Shut down the server gracefully

## 📝 Environment Validation

Environment variables are validated on startup using `envalid` to ensure all required configuration is present and correctly formatted.

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is part of the Verto Hiring Challenge.

---

**Note**: Make sure to configure all environment variables before running the application. Check the `.env.example` file for required variables.
