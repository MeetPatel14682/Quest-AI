import { response } from "express";
import mongoose from "mongoose";


// const contentSchema = new mongoose.Schema({
//   prompt: {type: String, required: true },
//   user: {type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
//   response: {type: String },
//   reference:{
//     next:{type:mongoose.Schema.Types.ObjectId, ref:"Content"},
//     previous:{type:mongoose.Schema.Types.ObjectId, ref:"Content"},
//     another:[
//         {type:mongoose.Schema.Types.ObjectId, ref:"Content"},
//     ]
//   }
// });

// export const Content = mongoose.model("Content", contentSchema);

const storySchema = new mongoose.Schema(
    {
        title: { type: String,required: true },
        description: { type:String, required: true },
        ownerid: [
            new mongoose.Schema({
                owner: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
                character: { type: String, required: true }
            }, { _id: false }) // disable extra _id inside array
        ],
        content: [
            {
                prompt: { type: String, required: true },
                user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true},
                response: { type: String, required: true },
            }
        ],
        // content: [contentSchema],
        compelete: { type: Boolean, default: false },
        public: { type: Boolean, default: false }
    }, { timestamps: true }
)

export const Story = mongoose.model("Story", storySchema);
