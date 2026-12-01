import mongoose, { type InferSchemaType, type Model } from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      maxlength: 80,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      maxlength: 254,
    },
    password: {
      type: String,
      required: false,
      select: false,
    },
    googleId: {
      type: String,
      unique: true,
      sparse: true,
    },
    /** Public handle, lowercase letters, numbers, dots and underscores. Unset (not empty) when the user has none, so the sparse index allows many. */
    username: {
      type: String,
      trim: true,
      lowercase: true,
      minlength: 3,
      maxlength: 30,
      unique: true,
      sparse: true,
    },
    bio: { type: String, trim: true, maxlength: 160 },
    website: { type: String, trim: true, maxlength: 200 },
    location: { type: String, trim: true, maxlength: 80 },
    /** Saved choices only. Absent values mean the defaults the UI shows. */
    preferences: {
      language: { type: String, enum: ["en", "es", "fr", "de", "pt", "hi", "ja"] },
      notifications: {
        productUpdates: { type: Boolean },
        publishing: { type: Boolean },
        tips: { type: Boolean },
      },
    },
    /** Cloudinary secure_url of the profile picture. Only ever set by the avatar API, never from user input. */
    avatarUrl: {
      type: String,
      trim: true,
      maxlength: 500,
    },
    /** Cloudinary public_id of that picture, used to delete or replace it. */
    avatarPublicId: {
      type: String,
      trim: true,
      maxlength: 200,
    },
  },
  // "throw" turns a field the schema does not know into an error. The default silently drops it, which is how a
  // document can end up saved with nothing but _id.
  { timestamps: true, strict: "throw" },
);

export type UserDoc = InferSchemaType<typeof userSchema>;

// During development Next.js hot-reloads this file but keeps mongoose.models alive. Reusing a model compiled from an
// older schema would silently ignore fields added or renamed since, so recompile it. In production this runs once.
if (process.env.NODE_ENV !== "production" && mongoose.models.User) mongoose.deleteModel("User");

export const User: Model<UserDoc> =
  (mongoose.models.User as Model<UserDoc> | undefined) ??
  mongoose.model<UserDoc>("User", userSchema);