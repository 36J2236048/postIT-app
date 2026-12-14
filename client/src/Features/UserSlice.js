//create store from createsilce
import {createAsyncThunk, createSlice} from "@reduxjs/toolkit";
import axios from "axios";
//now initiale state have some data which from example data file.
//UserDat is temproray store.
const initialState = {
    users:{},
    isLoading:false,
    isSuccess:false,
    isError:false,
};
//Thunk name:registerUser.
//slice name: users.
export const registerUser = createAsyncThunk("users/registerUser",
    async(UsersData)=>
    {
        try
        {
            //the http is the path of the server.
            //we add by writing post with axios the values name, password and email.
            const response = await
            axios.post("https://postit-app-server-dxpf.onrender.com/registerUser",{
                name:UsersData.name,
                email:UsersData.email,
                password:UsersData.password,

            });
            console.log(response);
            const user = response.data.user;
            return user;
        }
        catch(error)
        {
            console.log(error);
        }
    }

);

//login
export const login = createAsyncThunk("users/login", async(userData)=>
{
    try
    {
        const response = await axios.post("https://postit-app-server-dxpf.onrender.com/login", 
            {
                email:userData.email,
                password:userData.password
            });
            const user = response.data.user;
            console.log(response);
            return user;
    }
    catch(error)
    {
        const err = "Invalid Credentials";
        alert(err);
        throw new Error(err);
    }
}
);

//logout
export const logout = createAsyncThunk("/users/logout", async () => 
    {
        try {
            const response = await
        axios.post ("https://postit-app-server-dxpf.onrender.com/logout");
        } catch (error) {}
});


//create update profile thunk
export const updateUserProfile = createAsyncThunk(
    "user/updateUserProfile",
    async (userData , thunkAPI) => {
        try {
            //send put request to the server to update the user profile
            const response = await axios.put(
                `https://postit-app-server-dxpf.onrender.com/updateUserProfile/${userData.email}`,
                userData
            );
            
            return response.data.user || response.data;
        } catch (error) {
            //log any errors that occur during the request
            return thunkAPI.rejectWithValue(
                error.response?.data?.message || error.message
            );
        }
    }
);

export const userSlice = createSlice(
    {
        name:"users",
        initialState,
        //to handle store data -> reducers (only for store).
        //create reducer for adding which is addUser.
        //handle data from the store (temporary store) called Sync data transfur.
        reducers: 
        {

        },

        //extra reducer for the database (Async data transfur-> client to server)
        extraReducers: (builder) => {
            builder //handle different actions
            //register
               .addCase(registerUser.pending, (state) => {
                state.isLoading = true;
               })
               .addCase(registerUser.fulfilled, (state, action) => {
                state.isLoading = false;
                state.isSuccess = true;
               })
               .addCase(registerUser.rejected, (state) => {
                state.isLoading = false;
               })
                //login
               .addCase(login.pending, (state) => {
                state.isLoading = true;
               })
               .addCase(login.fulfilled, (state, action) => {
                state.users = action.payload;
                state.isLoading = false;
                state.isSuccess = true;
               })
               .addCase(login.rejected, (state) => {
                state.isLoading = false;
                state.isError = true;
               })

                //logout
                .addCase(logout.pending, (state) => {
                        state.isLoading = true;
                })
                .addCase(logout.fulfilled, (state, action) => {
                        state.users = {};
                        state.isLoading = false;
                        state.isSuccess = false;
                })
                .addCase(logout.rejected, (state) => {
                        state.isLoading = false;
                        state.isError = true;
                })

                //update profile
                .addCase(updateUserProfile.pending, (state) => {
                    state.isLoading = true;
                })
                .addCase(updateUserProfile.fulfilled, (state, action) => {
                    state.users = action.payload;
                    state.isLoading = false;
                })
                .addCase(updateUserProfile.rejected, (state) => {
                    state.isLoading = false;
                    state.isError = true;
                });
        },

    }
);
export default userSlice.reducer;
