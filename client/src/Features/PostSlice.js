import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

//create initialState:
const initialState = {
    posts: [],
    comments: [],
    likes: [],
};

//create save post thunk
export const savePost = createAsyncThunk("posts/savePost", async (postData) => {
    try {
        const response = await axios.post("https://postit-app-server-dxpf.onrender.com/savePost", {
            postMsg: postData.postMsg,
            email: postData.email,//postData comes from Post.js
        });
        const post = response.data.post;
        return post; //return the new post to redux
    } catch (error) {
        console.log(error);
    }
});

//create getPosts thunk
export const getPosts = createAsyncThunk("post/getPosts", async () => {
    try {
        const response = await axios.get("https://postit-app-server-dxpf.onrender.com/getPosts");
        return response.data.posts;
    } catch (error) {
        console.log(error);
    }
});

//create delete post thunk
export const deletePost = createAsyncThunk("posts/deletePost", async (postId) => {
  try {
  const response = await axios.delete(
    `https://postit-app-server-dxpf.onrender.com/deletePost/${postId}` //pass Id as a parameter to MongoDB //pass to server
  );

  const post = response.data.post; // the deleted post returned by the API  //response comes from server

  return post; //return the deleted post to redux //return to client side
  } catch (error) {
    console.log(error);
  }
});
//create post slice:
const postSlice = createSlice({
    name: "posts",
    initialState: initialState,
    reducers: {},
    extraReducers: (builder)=>{
        builder
          .addCase(savePost.pending, (state) => {
            state.status = "loading";
          })
          .addCase(savePost.fulfilled, (state, action) => {
            console.log(action.payload);
            state.status = "succeeded";
            //update state with fetched posts adding the latest post in the beginning
            state.posts.unshift(action.payload); //value added to store
          })
          .addCase(savePost.rejected, (state, action) => {
            state.status = "failed";
            state.error = action.error.message;
          })

          .addCase(getPosts.pending, (state) => {
            state.status = "loading";
          })
          .addCase(getPosts.fulfilled, (state, action) => {
            state.status = "succeeded";
            //update the state with fetched posts
            console.log(action.payload);
            state.posts = action.payload;
          })
          .addCase(getPosts.rejected, (state, action) => {
            state.status = "failed";
            state.error = action.error.message;
          })

          //delete
          .addCase(deletePost.fulfilled, (state, action) => {
            state.status = "succeeded";
          //remove the deleted post from redux state
            state.posts = state.posts.filter( //remove from store so it's not displaying in the page
          (post) => post._id !== action.payload._id
          );
          })
          .addCase(deletePost.rejected, (state, action) => {
            state.status = "failed";
            state.error = action.error.message; //in rejected there is no loading because it's only to display the error
          });


    },
});
export default postSlice.reducer;
