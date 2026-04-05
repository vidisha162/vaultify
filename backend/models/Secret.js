import mongoose from "mongoose";

const secretSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    title: {
      type: String,
      required: true,
      trim: true,
      maxlength: 100,
    },
    encrypted: {
      type: String,
      required: true,
    },
    category: {
      type: String,
      enum: ["password", "api_key", "note", "card", "other"],
      default: "password",
    },
    favorite: {
      type: Boolean,
      default: false,
    },
    website: {
      type: String,
      trim: true,
      default: "",
    },
    username: {
      type: String,
      trim: true,
      default: "",
    },
  },
  { timestamps: true }
);

const Secret = mongoose.model("Secret", secretSchema);
export default Secret;