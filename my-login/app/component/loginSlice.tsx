import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface User {
  id: string; // unique ID for each user
  department: string;
  name: string;
  emailId: string;
  password:string;
  phoneNo: string;
}

interface UserState {
  email: any;
  users: User[]; // multiple users list
  selectedUser: User | null; // for editing
}

const initialState: UserState = {
  users: [],
  selectedUser: null,
};

// Helper function for saving to localStorage
const saveToStorage = (users: User[]) => {
  localStorage.setItem("users", JSON.stringify(users));
};

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    // ✅ Create user
    addUser(state, action: PayloadAction<User>) {
      state.users.push(action.payload);
      saveToStorage(state.users);
    },

    // ✅ Read all users from localStorage
    loadUsers(state) {
      const data = localStorage.getItem("users");
      if (data) {
        state.users = JSON.parse(data);
      }
    },

    // ✅ Select a user for editing
    selectUser(state, action: PayloadAction<string>) {
      const found = state.users.find((u) => u.id === action.payload);
      state.selectedUser = found || null;
    },/*  selectUser (state,aciton :payloadAction<string){
     const found = state.user.find((u)=> u.id === action.payload);
     state.selectedUser = found || null;
     }
     updateUser(state,action: payloadAction <User>){
     const index = state.users.findIndex((u)=>u.id === action.payload.id);
     if (inedx !==-1){
      state.users[index]= action.payload;
      saveToStorage(state.users);
      }}
    */
 
    
    // ✅ Update user details
    updateUser(state, action: PayloadAction<User>) {
      const index = state.users.findIndex((u) => u.id === action.payload.id);
      if (index !== -1) {
        state.users[index] = action.payload;
        saveToStorage(state.users);
      }
    },

    // ✅ Delete user
    deleteUser(state, action: PayloadAction<string>) {
      state.users = state.users.filter((u) => u.id !== action.payload);
      saveToStorage(state.users);
    },
    

    // ✅ Clear everything
    clearAllUsers(state) {
      state.users = [];
      localStorage.removeItem("users");
    },
  },
});


export const {addUser,loadUsers,selectUser,updateUser,deleteUser,clearAllUsers,
} = userSlice.actions;

export default userSlice.reducer;

