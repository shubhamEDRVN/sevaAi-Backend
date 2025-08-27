const dotenv = require("dotenv");
dotenv.config();

var createError = require("http-errors");
var express = require("express");
var path = require("path");
var cookieParser = require("cookie-parser");
var logger = require("morgan");
const cors = require("cors");
const helmet = require("helmet");
const session = require("express-session");
const MongoStore = require("connect-mongo");
const passport = require("passport");
const connectDB = require("./config/db");
const { errorHandler, logger: customLogger } = require("./utils/errorHandler");
const { generalLimiter, authLimiter, apiLimiter } = require("./middlewares/rateLimiting");

var indexRouter = require("./routes/index");
var usersRouter = require("./routes/users");
const complaintRoutes = require("./routes/complaintRoutes");
const healthRoutes = require("./routes/healthRoutes");

var app = express();

connectDB();

// Security middleware
app.use(helmet({
  crossOriginEmbedderPolicy: false,
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      styleSrc: ["'self'", "'unsafe-inline'"],
      scriptSrc: ["'self'"],
      imgSrc: ["'self'", "data:", "https:"],
    },
  },
}));

// Rate limiting
app.use('/api/auth', authLimiter);
app.use('/api/', apiLimiter);
app.use(generalLimiter);

app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: false, limit: '10mb' }));

// CORS configuration
const allowedOrigins = process.env.NODE_ENV === 'production' 
  ? process.env.ALLOWED_ORIGINS?.split(',') || []
  : ["http://localhost:5000", "http://localhost:5173", "http://localhost:3000"];

app.use(
  cors({
    origin: function (origin, callback) {
      // Allow requests with no origin (mobile apps, curl, etc.)
      if (!origin) return callback(null, true);
      
      if (allowedOrigins.includes(origin)) {
        return callback(null, true);
      } else {
        return callback(new Error('Not allowed by CORS'), false);
      }
    },
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With'],
  })
);

// Logging
if (process.env.NODE_ENV === "development") {
  app.use(logger("dev"));
} else {
  app.use(logger("combined"));
}

// Sessions
app.use(
  session({
    secret: process.env.SESSION_SECRET || "hackathon_secret",
    resave: false,
    saveUninitialized: false,
    store: MongoStore.create({ 
      mongoUrl: process.env.MONGO_URI,
      touchAfter: 24 * 3600 // lazy session update
    }),
    name: "connect.sid", // Explicitly set the session name
    cookie: {
      maxAge: 1000 * 60 * 60 * 24, // 1 day
      secure: process.env.NODE_ENV === "production", // Use secure cookies in production
      httpOnly: true, // Prevent XSS attacks
      sameSite: process.env.NODE_ENV === "production" ? "none" : "lax", // Allow cross-site requests in production
    },
  })
);

require("./utils/eventPriorityUpdater");

// Passport
require("./config/passport")(passport);

app.use(passport.initialize());
app.use(passport.session());

// view engine setup
app.set("views", path.join(__dirname, "views"));
app.set("view engine", "pug");

app.use(cookieParser());
app.use(express.static(path.join(__dirname, "public")));

// Health check routes (before other routes)
app.use('/', healthRoutes);

app.use("/", indexRouter);
app.use("/users", usersRouter);
// app.use("/auth", authRoutes);
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/complaints", complaintRoutes);
app.use("/api/chat", require("./routes/chatRoutes"));
app.use("/api/users", usersRouter);
app.use("/api/dashboard", require("./routes/dashboardRoutes"));
app.use("/api/workers", require("./routes/workerRoutes"));

const hodRoutes = require("./routes/hodRoutes");
app.use("/api/hod", hodRoutes);

// catch 404 and forward to error handler
app.use(function (req, res, next) {
  next(createError(404));
});

// Use custom error handler
app.use(errorHandler);

module.exports = app;
