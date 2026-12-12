import mongoose, { type Document, Schema } from "mongoose";

export interface IDraft extends Document {
  id: string;
  title: string;
  content: string;
  createdAt: number;
  updatedAt: number;
}

const DraftSchema = new Schema<IDraft>(
  {
    title:   { type: String, default: "Untitled" },
    content: { type: String, default: "" },
  },
  {
    // Store createdAt / updatedAt as millisecond timestamps (matches frontend)
    timestamps: { currentTime: () => Date.now() },
  },
);

// Expose _id as id string in JSON responses
DraftSchema.set("toJSON", {
  virtuals: true,
  transform: (_doc, ret) => {
    ret.id = ret._id.toString();
    delete ret._id;
    delete ret.__v;
    return ret;
  },
});

export const DraftModel = mongoose.model<IDraft>("Draft", DraftSchema);
