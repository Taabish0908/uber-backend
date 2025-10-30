import { IVehicle } from "../models/user.model.js";

export interface IRegisterRequest {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  profileImage?: string | null;
}

export interface ILoginResponse {
  success: boolean;
  message: string;
  data: any;
}

export interface ILoginRequest {
  email: string;
  password: string;
}

export interface IRegisterCaptain {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  vehicle: IVehicle;
  profileImage?: string | null;
}
