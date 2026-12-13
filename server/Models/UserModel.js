import mongoose from "mongoose";

//create schema (means structure).
const UserSchema = mongoose.Schema(
    {
        name:{type:String,required:true}, //required means that it should be entering a value.
        email:{type:String,required:true, unique:true}, //unique means email can't be repeated .
        password:{type:String,required:true},
        profilePict:{type:String, defualt:""}
    }
); //Schema is built-in function.
//export UserModel.
const UserModel = mongoose.model("userinfos",UserSchema);
export default UserModel; //export to use in another page
