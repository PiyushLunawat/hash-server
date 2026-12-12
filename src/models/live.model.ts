import mongoose, { Schema } from "mongoose";

export interface ILiveLink {
  id: string;
  src: string; // embeddable player URL
  createdAt: number;
  updatedAt: number; // bumped each time the link is played again
}

const LiveLinkSchema = new Schema(
  {
    src: { type: String, required: true, unique: true, trim: true },
  },
  {
    collection: "live", // otherwise Mongoose would name it "livelinks"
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

export const LiveLinkModel = mongoose.model("LiveLink", LiveLinkSchema);
