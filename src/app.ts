import express, {
  ErrorRequestHandler,
  NextFunction,
  Request,
  Response,
} from "express";
import cors from "cors";
import helmet from "helmet";

import userRoutes from "./routes/user.route.js";

import { CustomError } from "./utils/error.js";
import mongoSanitize from "express-mongo-sanitize";
import hpp from "hpp";
import multer from "multer";
import cookieParser from "cookie-parser";
const app = express();

app.use(helmet());
app.use(mongoSanitize());
app.use(hpp());
app.use(cookieParser());
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true, limit: "10mb" }));

app.use(
  cors({
    origin: "*",
  })
);

app.get("/", (_, res) => {
  res.status(200).json({
    success: true,
    message: "Server is running successfully",
  });
});

app.use("/api/v1/user", userRoutes);

const errorHandlerMiddleware: ErrorRequestHandler = (
  err,
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  // If headers are already sent, delegate to default error handler
  if (res.headersSent) {
    return next(err);
  }

  // Handle Multer file upload errors
  if (err instanceof multer.MulterError) {
    let errorMessage = "File upload error.";

    switch (err.code) {
      case "LIMIT_FILE_SIZE":
        errorMessage = "File size exceeds 20MB. Please upload a smaller file.";
        break;
      case "LIMIT_FILE_COUNT":
        errorMessage = "Too many files uploaded at once.";
        break;
      case "LIMIT_UNEXPECTED_FILE":
        errorMessage = "Unexpected file type.";
        break;
    }
    res.status(400).json({ success: false, message: errorMessage });
    return;
  }

  // Handle application-specific errors
  if (err instanceof CustomError) {
    res.status(err.statusCode).json({
      success: false,
      message: err.message,
    });
    return;
  }

  // Catch-all for unexpected errors (500 - Internal Server Error)
  res.status(500).json({
    success: false,
    message: "Internal Server Error",
  });
};

// Attach Error Handler Middleware to Express
app.use(errorHandlerMiddleware);

export { app };
