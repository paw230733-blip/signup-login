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
    },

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



 
/*
interface UserState {
    id : string;
  department: string;
  name: string;
  emailId: string;
  phoneNo: string;
}

const initialState: UserState = {
  department: "",
  name: "",
  emailId: "",
  phoneNo: "",
};

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    setDepartment(state, action: PayloadAction<string>) {
      state.department = action.payload;
      localStorage.setItem("department", action.payload);
    },
    setName(state, action: PayloadAction<string>) {
      state.name = action.payload;
      localStorage.setItem("name", action.payload);
    },
    setEmailId(state, action: PayloadAction<string>) {
      state.emailId = action.payload;
      localStorage.setItem("emailId", action.payload);
    },
    setPhoneNo(state, action: PayloadAction<string>) {
      state.phoneNo = action.payload;
      localStorage.setItem("phoneNo", action.payload);
    },
  },
});

export const { setDepartment, setName, setEmailId, setPhoneNo } =
  userSlice.actions;
export default userSlice.reducer;
*/