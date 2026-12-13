import {configureStore} from "@reduxjs/toolkit";
//configure store(memory space).
import usersReducer  from "./Features/UserSlice";
//import postReducer from postSlice
import postReducer from "./Features/PostSlice"; //for Post table
export const store = configureStore(
    {
        reducer:{
            users: usersReducer,
            posts: postReducer,
        }
    }
);
//inside reducers we can create our functions.