import mongoose from "mongoose";
import { thirtyDaysFromNow } from "../utils/time.js";
import { genUniqueId } from "../utils/genUniqueId.js";

const urlSchema = new mongoose.Schema({
  original_url: {
    type: String,
    required: true,
  },
  short_url: {
    type: String,
    required: true,
    default: () => genUniqueId(),
    unique: true,
  },
  created_at: {
    type: Date,
    default: Date.now(),
    immutable: true,
  },
  expires_at: {
    type: Date,
    default: () => thirtyDaysFromNow(),
    immutable: true,
  },
});

export const Url = mongoose.model("Url", urlSchema);
