taskmodel.js
import mongoose from "mongoose";

const taskSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true
        },

        description: String,

        status: {
            type: String,
            default: "Pending"
        },

        user: {
            type:
                mongoose.Schema.Types.ObjectId,

            ref: "User"
        }
    },
    {
        timestamps: true
    }
);

export const Task =
    mongoose.model("Task", taskSchema);
