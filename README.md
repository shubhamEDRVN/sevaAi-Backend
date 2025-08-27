# Seva AI Backend - Production Setup

This is the backend service for Seva AI, a complaint management system.

## Features

- **Security**: Helmet middleware, rate limiting, CORS configuration
- **Monitoring**: Health checks, structured logging with Winston
- **Validation**: Joi-based request validation
- **Error Handling**: Centralized error handling with proper logging
- **Production Ready**: Environment-based configurations

## Prerequisites

- Node.js 18+ 
- MongoDB database
- Environment variables configured

## Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Copy environment variables:
   ```bash
   cp .env.example .env
   ```
4. Configure your environment variables in `.env`

## Environment Variables

Required environment variables:

- `PORT`: Server port (default: 5000)
- `NODE_ENV`: Environment (development/production)
- `MONGO_URI`: MongoDB connection string
- `SESSION_SECRET`: Session secret key
- `CLOUDINARY_CLOUD_NAME`: Cloudinary cloud name
- `CLOUDINARY_API_KEY`: Cloudinary API key  
- `CLOUDINARY_API_SECRET`: Cloudinary API secret
- `GEMINI_API_KEY`: Google Gemini AI API key
- `ALLOWED_ORIGINS`: Comma-separated list of allowed origins (production)

## Scripts

- `npm start`: Start production server
- `npm run dev`: Start development server with nodemon

## API Endpoints

### Health Checks
- `GET /health`: Health check with database status
- `GET /ready`: Readiness probe
- `GET /live`: Liveness probe

### Authentication
- `POST /api/auth/register`: User registration
- `POST /api/auth/login`: User login
- `POST /api/auth/logout`: User logout

### Complaints
- `GET /api/complaints`: Get complaints
- `POST /api/complaints`: Create complaint
- `PUT /api/complaints/:id`: Update complaint
- `DELETE /api/complaints/:id`: Delete complaint

## Deployment

### Render Deployment

1. Connect your GitHub repository to Render
2. Set the following in Render dashboard:
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Environment**: Node
   - **Region**: Choose appropriate region

3. Add environment variables in Render dashboard

### Railway Deployment

1. Connect your GitHub repository to Railway
2. Railway will auto-detect Node.js and use `npm start`
3. Add environment variables in Railway dashboard

### Heroku Deployment

1. Install Heroku CLI
2. Login and create app:
   ```bash
   heroku login
   heroku create your-app-name
   ```
3. Set environment variables:
   ```bash
   heroku config:set NODE_ENV=production
   heroku config:set MONGO_URI=your_mongo_uri
   # Add other environment variables
   ```
4. Deploy:
   ```bash
   git push heroku main
   ```

## Docker Deployment

1. Build image:
   ```bash
   docker build -t seva-ai-backend .
   ```

2. Run container:
   ```bash
   docker run -p 5000:5000 --env-file .env seva-ai-backend
   ```

## Security Features

- **Helmet**: Security headers
- **Rate Limiting**: Prevents abuse
- **CORS**: Cross-origin resource sharing control
- **Input Validation**: Joi schema validation
- **Error Handling**: Sanitized error responses

## Monitoring

- **Health Checks**: Available at `/health`, `/ready`, `/live`
- **Logging**: Winston logger with file and console output
- **Error Tracking**: Centralized error handling

## Performance

- **Session Store**: MongoDB session store
- **JSON Limits**: 10MB request size limit
- **Connection Pooling**: MongoDB connection pooling

## Support

For deployment issues, check:
1. Environment variables are set correctly
2. Database connection is working
3. Health check endpoint responds
4. Logs for any errors
