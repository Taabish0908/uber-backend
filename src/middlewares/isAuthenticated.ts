import { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";
import { Types } from "mongoose";
import { User } from "../models/user.model.js";
import { CustomJwtPayload } from "../types/index.types.js";
import { errorHandler } from "../utils/error.js";
import { BlackListToken } from "../models/blackListToke.model.js";

export const isAuthenticated = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const authHeader =
    req.headers?.authorization?.split(" ")[1] ||
    req.headers["authorization"] ||
    req.cookies.token;
  // if (!authHeader || !authHeader.startsWith("Bearer")) {
  //   return next(errorHandler(401, "Authorization token missing or malformed!"));
  // }

  if (!authHeader) {
    return next(errorHandler(401, "Authorization token missing or malformed!"));
  }
  const token = authHeader;
  const blackListToken = await BlackListToken.findOne({ token });

  if (blackListToken) {
    return next(errorHandler(401, "Session expired!. Please login again."));
  }

  try {
    const secret = process.env.JWT_SECRET;
    if (!secret) {
      throw new Error(
        "JWT_SECRET is not defined in the environment variables."
      );
    }

    const decoded = jwt.verify(token, secret) as CustomJwtPayload;

    const user = await User.findOne({
      _id: new Types.ObjectId(decoded?._id),
    });
    if (!user) {
      return next(errorHandler(401, "Session expired!. Please login again."));
    }
    // if (!user.isActive) {
    //   return next(
    //     errorHandler(
    //       401,
    //       "Your account has been disabled. Please contact support for further assistance."
    //     )
    //   );
    // }

    // if (user.isDeleted) {
    //   return next(
    //     errorHandler(
    //       401,
    //       "Your account has been deleted. Please contact support for further assistance."
    //     )
    //   );
    // }

    if (!user.role) {
      return next(
        errorHandler(
          401,
          "You are not authorized to perform this action. Please assign a valid role to your account."
        )
      );
    }

    // attach authenticated user to the request object (cast to any to satisfy TypeScript)
    (req as any).user = user;
    next();
  } catch (error: unknown) {
    if (error instanceof jwt.TokenExpiredError) {
      return next(
        errorHandler(401, "Session has expired! Please log in again.")
      );
    }

    if (error instanceof jwt.JsonWebTokenError) {
      return next(errorHandler(401, "Invalid token! Please log in again."));
    }

    if (error instanceof Error) {
      return next(
        errorHandler(
          401,
          error.message || "Login First and Provide a valid token!"
        )
      );
    }

    return next(errorHandler(500, "Error while authenticating user"));
  }
};
