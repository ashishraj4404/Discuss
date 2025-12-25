import mongoose, { Schema, model, models } from "mongoose";

const TopicSchema = new Schema(
  {
    slug: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    description: {
      type: String,
      required: true,
    },
    posts: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Post",
      },
    ],
  },
  {
    timestamps: true, // createdAt & updatedAt
  }
);

export const Topic = models.Topic || model("Topic", TopicSchema);
