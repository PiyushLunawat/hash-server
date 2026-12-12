import mongoose, { Schema } from "mongoose";

export interface IDraft {
  id: string;
  title: string;
  content: string;
  createdAt: number;
  updatedAt: number;
}

const DraftSchema = new Schema(
  {
    title: { type: String, default: "Untitled" },
    content: { type: String, default: "" },
  },
  {
    timestamps: { currentTime: () => Date.now() },
    toJSON: {
      virtuals: true,
      versionKey: false,
      transform: (_doc, ret: Record<string, unknown>) => {
        ret["id"] = String(ret["_id"]);
        ret["_id"] = undefined;
      },
    },
  },
);

export const DraftModel = mongoose.model("Draft", DraftSchema);
