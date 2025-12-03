import { Schema, model } from "mongoose";

const userSchema = new Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    status: { type: String, enum: ["available", "not-available"], default: "available" },
    role: { type: Schema.Types.ObjectId, ref: "Role" }
  },
  { timestamps: true }
);

export const User = model("User", userSchema);
