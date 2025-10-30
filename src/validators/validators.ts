import { NextFunction, Request, Response } from "express";
import { validationResult } from "express-validator";
import { errorHandler } from "../utils/error.js";

export const validateHandler = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const errors = validationResult(req);

  if (errors.isEmpty()) {
    return next();
  } else {
    // Format errors as a bullet point list
    const errorMessages = errors
      .array()
      .map((error) => `${error.msg}`)
      .join("|");
    throw errorHandler(400,`${errorMessages}`);
  }
};