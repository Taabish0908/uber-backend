import { NextFunction, Request, Response } from "express";
import {
  ILoginRequest,
  ILoginResponse,
  IRegisterCaptain,
  IRegisterRequest,
} from "../types/auth.types.js";
import { catchError } from "../utils/error.js";
import userService from "../service/user.service.js";
import { IUser } from "../models/user.model.js";
import { BlackListToken } from "../models/blackListToke.model.js";

export const registerUser = async (
  req: Request<{}, {}, IRegisterRequest>,
  res: Response<ILoginResponse>,
  next: NextFunction
) => {
  try {
    const { firstName, lastName, email, password } = req.body;

    const user = await userService.registerUser(
      firstName,
      lastName,
      email,
      password
    );

    return res.status(201).json({
      success: true,
      message: "User registered successfully",
      data: user,
    });
  } catch (error) {
    console.log(error);
    return catchError(next, error, "Failed to register user");
  }
};

export const loginUser = async (
  req: Request<{}, {}, ILoginRequest>,
  res: Response<ILoginResponse>,
  next: NextFunction
) => {
  try {
    const { email, password } = req.body;

    const user = await userService.login(email, password);
    res.cookie("token", user.token, { httpOnly: true });
    return res.status(200).json({
      success: true,
      message: `Welcome back ${user.user.firstName} ${user.user.lastName}`,
      data: user,
    });
  } catch (error) {
    console.log(error);
    return catchError(next, error, "Failed to login user");
  }
};

export const myProfile = async (
  req: Request & { user: IUser },
  res: Response,
  next: NextFunction
) => {
  try {
    const currentUser = req.user as IUser;
    const user = await userService.myProfile(currentUser._id.toString());
    return res.status(200).json({ success: true, data: user });
  } catch (error) {
    return catchError(next, error, "Failed to get user profile");
  }
};

export const logout = async (
  req: Request & { user: IUser },
  res: Response,
  next: NextFunction
) => {
  try {
    res.clearCookie("token");
    const token =
      req.headers?.authorization?.split(" ")[1] ||
      req.headers["authorization"] ||
      req.cookies.token;
    await BlackListToken.create({ token });
    return res.status(200).json({ success: true, message: "User logged out" });
  } catch (error) {
    return catchError(next, error, "Failed to logout user");
  }
};

export const registerCaptain = async (
  req: Request<{}, {}, IRegisterCaptain>,
  res: Response<ILoginResponse>,
  next: NextFunction
) => {
  try {
    const { firstName, lastName, email, password, vehicle } = req.body;

    const user = await userService.registerCaptain(
      firstName,
      lastName,
      email,
      password,
      vehicle,
    );

    return res.status(201).json({
      success: true,
      message: "User registered successfully",
      data: user,
    });
  } catch (error) {
    console.log(error);
    return catchError(next, error, "Failed to register user");
  }
};
