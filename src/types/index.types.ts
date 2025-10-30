import { Types } from "mongoose";
import { JwtPayload } from "jsonwebtoken";

// Custom payload type to include _id
export interface CustomJwtPayload extends JwtPayload {
    _id: Types.ObjectId;
    exp: number;
    iat: number;
}