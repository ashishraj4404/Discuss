import mongoose from "mongoose";

const VerificationTokenSchema = new mongoose.Schema({
  identifier: String,
  token: { type: String, unique: true },
  expires: Date,
});

VerificationTokenSchema.index(
  { identifier: 1, token: 1 },
  { unique: true }
);

export const VerificationToken =
  mongoose.models.VerificationToken ||
  mongoose.model("VerificationToken", VerificationTokenSchema);
