import { Document, model, Schema, Types } from "mongoose";

export interface IBlackListToken extends Document {
  token: string | null;
  createdAt: Date;
}

const blackListTokenSchema = new Schema<IBlackListToken>({
  token: {
    type: String,
    required: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
    expires: 60 * 60 * 24, // 1 day
  },
});

export const BlackListToken = model<IBlackListToken>(
  "BlackListToken",
  blackListTokenSchema
);
