import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { Document, model, Schema, Types } from "mongoose";
import { RoLeEnum, UserStatusEnum } from "../constant/constant.js";

export interface IVehicle {
  color: string;
  plate: string;
  capacity: number;
  vehicleType: string;
}
export interface ILocation {
  lat: number;
  lng: number;
}
export interface IUser extends Document {
  _id: Types.ObjectId;
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  socketId: string;
  profileImage: string;
  createdAt: Date;
  updatedAt: Date;
  role: "user" | "admin" | "captain";
  vehicle: IVehicle;
  location: ILocation;
  status: string;

  comparePassword(password: string): Promise<boolean>;
  generateAuthToken(): string;
}
const userSchema = new Schema<IUser>(
  {
    firstName: {
      type: String,
      required: true,
      minlength: [2, "First name must be at least 2 characters long"],
    },
    lastName: {
      type: String,
      required: false,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    password: {
      type: String,
      required: true,
      select: false,
    },
    socketId: {
      type: String,
      required: false,
    },
    profileImage: {
      type: String,
      required: false,
    },
    role: {
      type: String,
      enum: Object.values(RoLeEnum),
    },
    status: {
      type: String,
      enum: Object.values(UserStatusEnum),
      default: UserStatusEnum.INACTIVE,
    },
    vehicle: {
      color: {
        type: String,
        required: false,
        minlength: [2, "First name must be at least 2 characters long"],
        default: null,
      },
      plate: {
        type: String,
        required: false,
        minlength: [2, "First name must be at least 2 characters long"],
        default: null,
      },
      capacity: {
        type: Number,
        required: false,
        default: null,
      },
      vehicleType: {
        type: String,
        required: false,
        default: null,
        enum: ["car", "motorcycle", "auto"],
      },
    },
    location: {
      lat: {
        type: Number,
        required: false,
        default: null,
      },
      lng: {
        type: Number,
        required: false,
        default: null,
      },
    },
  },
  {
    timestamps: true,
  }
);

userSchema.methods.generateAuthToken = function () {
  const token = jwt.sign({ _id: this._id }, process.env.JWT_SECRET, {
    expiresIn: "24h",
  });
  return token;
};

userSchema.methods.comparePassword = async function (password: string) {
  return await bcrypt.compare(password, this.password);
};

// userSchema.statics.hashPassword = async function (password: string) {
//   return await bcrypt.hash(password, 10);
// };
export const User = model<IUser>("User", userSchema);
