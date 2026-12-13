//create a model in server connecting it to MonogoDB Database for Posts
import mongoose from "mongoose";

const PostSchema = mongoose.Schema(
    {
        postMsg: {
            type: String,
            required: true,
        },
        email: {
            type: String,
            required:true,
        },
        likes: {
            count: {
                type: Number,
                default: 0,
            },
            users: {
                type: [String], //array of strings for users who liked he post
                defualt: [],
            },
        },        
    }, 
    { //when it's created -> timestamps
    timestamps: {
        createdAt: true,
        updatedAt: false, //set false to disable updateAt
        },      
    }
);

const PostModel = mongoose.model("posts", PostSchema);
export default PostModel;