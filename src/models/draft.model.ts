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
    title: { type: String, default: "Untitled" },
    content: { type: String, default: "" },
  },
  {
    timestamps: { currentTime: () => Date.now() },
  },
);

DraftSchema.set("toJSON", {
  virtuals: true,
  transform: (_doc, ret) => {
    ret.id = String(ret._id);
    ret._id = undefined;
    ret.__v = undefined;
    return ret;
  },
});

export const DraftModel = mongoose.model<IDraft>("Draft", DraftSchema);
