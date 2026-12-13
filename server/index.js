import mongoose from "mongoose";
import cors from "cors";
import express from "express";
import UserModel from "./Models/UserModel.js";
import bcrypt from "bcrypt"; //to encrypt the password
{/*import {webcrypto} from "node:crypto";globalThis.crypto = webcrypto;*/}
import PostModel from "./Models/Posts.js";
//import multer
import multer from "multer";
//import fs
import fs from "fs";
//import path
import path from "path";
//showing static files
import { fileURLToPath } from "url";
import {dirname } from "path";

//creat instence of express (app).
//express alowing to connect from client with server.
const app = express();
app.use(express.json({ limit: "10mb" })); //put limit size for the picture
app.use(cors());
const connectionString = `mongodb+srv://alzahraajuma527_db_user:admin@postit.05i9n8g.mongodb.net/`;
mongoose.connect(connectionString)

//convert URL of the current module to a file path
const __filename = fileURLToPath(import.meta.url);

//get thw directory name from the current file path
const __dirname = dirname(__filename);

// Set up middleware to serve static files from the 'uploads' directory
// Requests to '/uploads' will serve files from the local 'uploads' folder
app.use("/uploads", express.static(__dirname + "/uploads")); //file that have the pics we upload

//Set up multer for file storage
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, "uploads/"); //specify the directory to save uploaded files
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + "-" + file.originalname); //unique file name
    },
});
//create multer instance
const upload = multer({ storage: storage }); //multer for disk storage

//post means to send the data into the database in mongoDB.
///registerUser this is function name (path) //post means insert to MongoDB
app.post("/registerUser", async(req,res)=>
{
    try
    { //take request from body.
        const name = req.body.name;
        const email = req.body.email;
        const password = req.body.password;
        const hashedpassword = await bcrypt.hash(password,10); //encrypting (hiding the password this is for security).
        const user= new UserModel({
            name:name,
            email:email,
            password:hashedpassword,

        }); //await to wait 
        await user.save(); // save function to save the data. //save is the function to inserting the data to the database.
        //res means response sending from the server to the client.
        //user is the model that we create it.
        //msg to display message that the recird is inserted.
        res.send({user:user,msg:"Record Successfully Inserted!"});


    }
    catch(error)
    {
        res.status(500).json({error:"An Error occured!"}); // to display the server error.

    }
}
)

app.post("/login", async (req, res) => {
    try{
        const { email, password } = req.body;
        const user = await UserModel.findOne({ email: email });
        if (!user) {
            return res.status(500).json({ error: "User not found."});
        }
        console.log(user);
        const passwordMatch = await bcrypt.compare(password, user.password);

        if (!passwordMatch) {
            return res.status(401).json({ error: "Authantication failed" });
        }

        res.status(200).json({ user, message: "Success." });
    }
    catch(err)
    {
        res.status(500).json({ error: err.message });

    }
});

app.post("/logout", async (req, res) => {
    res.status(200).json({message: "Logged out Successfully" });
});

//create the save post API for saving Post
app.post("/savePost", async (req, res) => {
    try {
        const postMsg = req.body.postMsg;
        const email = req.body.email;

        const post = new PostModel({
            postMsg: postMsg,
            email: email,
        });

        await post.save(); //save post messages into the database MongoDB
        res.send({ post: post, msg: "Added."});
    } catch (error) {
        res.status(500).json({ error: "An error occured"});
    }
});

//GET API -getPost
app.get("/getPosts", async (req, res) => {
    try {
        //fetch all posts from the "PostModel" collection, sorted by createdAt in decending order //createdAt = -1 with new info sorting
        const posts = await PostModel.find({}).sort({ createdAt: -1 });

        const countPost = await PostModel.countDocuments({});

        res.send({ posts: posts, count: countPost}); //sending back to client as a response
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "An error occurred"});
    }
});

//delete post message 
app.delete("/deletePost/:id", async (req, res) => {
    try {
        const id = req.params.id;

        const deletePost = await PostModel.findByIdAndDelete(id);

        if (!deletePost) {
            return res.status(404).json({ msg: "Post not found."});
        }

        res.send({ post: deletePost, msg: "Deleted successfully."});

    } catch (error) {
        res.status(500).json({ error: "An error occurred."});
    }
});

//update user profile (put)
app.put("/updateUserProfile/:email", async (req, res) => {
    const email = req.params.email;
    const {name , password, profilePict} = req.body;

    try { //find user by email in the database
        const userToUpdate = await UserModel.findOne({ email: email});
        if (!userToUpdate) {
            return res.status(404).json({ error: "User not found"});
        }
        userToUpdate.name = name;
         //hash the new password and update if it has changed
        if (password && password !== userToUpdate.password ) {
            userToUpdate.password = await bcrypt.hash(password, 10);
        } 

        //not necessary but it's for profile pic
        if (profilePict) {
            const base64Data = profilePict.replace(
                /^data:image\/\w+;base64,/,
                ""
            );
            const extension = profilePict.match(
                /^data:image\/(\w+);base64,/
            )?.[1];

            if (!extension) {
                return res.status(400).json({ error: "Invalid image format"});
            }

            const filename = Date.now() + "." +extension;
            const uploadPath = path.join(__dirname, "uploads");

            if (!fs.existsSync(uploadPath)) {
                fs.mkdirSync(uploadPath, {recursive: true });
            }

            fs.writeFileSync(
                path.join(uploadPath, filename),
                Buffer.from(base64Data, "base64")
            );

            if (userToUpdate.profilePict) {
                const oldFilePath = path.join(
                    uploadPath,
                    userToUpdate.profilePict
                );

                if (fs.existsSync(oldFilePath)) {
                    fs.unlinkSync(oldFilePath);
                }
            }

            userToUpdate.profilePict = filename;

        }
        console.log("Password received:", !!password);
        console.log("Profile picture received:", !!profilePict);
        console.log("Profile picture length:", profilePict?.length);
        console.log("User:", userToUpdate);        
        await userToUpdate.save();

    res.send({ user: userToUpdate, msg: "Updated."});
    } catch (err) {

        res.status(500).json({ error: err.message });
    }
});




//create function listen to listen for client requests (listen request from client).
//port server is 3000.
app.listen(3001,()=>
{

    console.log("You are connected");
})