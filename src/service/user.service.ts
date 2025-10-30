import bcrypt from "bcryptjs";
import { Model, Types } from "mongoose";
import { IUser, IVehicle, User } from "../models/user.model.js";
import { errorHandler } from "../utils/error.js";
import { RoLeEnum } from "../constant/constant.js";

class UserService {
  constructor(private model: Model<IUser>) {
    this.model = model;
  }

  async registerUser(
    firstName: string,
    lastName: string,
    email: string,
    password: string,
    profileImage?: string | null
  ) {
    try {
      const existingUser = await this.model.findOne({ email }).lean();
      if (existingUser) {
        throw errorHandler(400, "A user with this email already exists");
      }
      const hashedPassword = await bcrypt.hash(password, 10);
      const user = await this.model.create({
        firstName,
        lastName,
        email,
        password: hashedPassword,
        profileImage,
        role: RoLeEnum.USER,
      });
      const token = user.generateAuthToken();
      return { user, token };
    } catch (error) {
      throw error;
    }
  }

  async login(email: string | Types.ObjectId, password: string) {
    try {
      const user = await this.model.findOne({ email }).select("+password");
      if (!user) {
        throw errorHandler(400, "Invalid email or password");
      }
      const isPasswordMatch = await user.comparePassword(password);
      if (!isPasswordMatch) {
        throw errorHandler(401, "Invalid email or password");
      }
      const token = user.generateAuthToken();
      user.password = undefined;
      if (user.role === RoLeEnum.USER) {
        user.vehicle = undefined;
        user.location = undefined;
        user.status = undefined;
      }
      return { user, token };
    } catch (error) {
      throw error;
    }
  }

  async myProfile(userId: string) {
    try {
      const user = await this.model.findById(userId).select("-password");
      if (!user) {
        throw errorHandler(404, "User not found");
      }
      if (user.role === RoLeEnum.USER) {
        user.vehicle = undefined;
        user.location = undefined;
        user.status = undefined;
      }
      return user;
    } catch (error) {
      throw error;
    }
  }
  async registerCaptain(
    firstName: string,
    lastName: string,
    email: string,
    password: string,
    vehicle: IVehicle,
    profileImage?: string | null
  ) {
    try {
      const existingUser = await this.model.findOne({ email }).lean();
      if (existingUser) {
        throw errorHandler(400, "A user with this email already exists");
      }
      const hashedPassword = await bcrypt.hash(password, 10);
      const user = await this.model.create({
        firstName,
        lastName,
        email,
        password: hashedPassword,
        profileImage,
        role: RoLeEnum.CAPTAIN,
        vehicle,
      });
      const token = user.generateAuthToken();
      return { user, token };
    } catch (error) {
      throw error;
    }
  }
}

const userService = new UserService(User);
export default userService;
