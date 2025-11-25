
/*import mongoose, { Schema, Document, model, models } from "mongoose";

export interface User extends Document {
  id: string;
  name: string;
  email: string;
  password: string;
}

const UserSchema: Schema = new Schema(
  {
    name: { type: String, required: true },

    email: { type: String, required: true, unique: true },

    password: { type: String, required: true },
  },
  { timestamps: true }
);

// Prevent model overwrite in Next.js
const UserModel = models.User || model<User>("User", UserSchema);

export default UserModel;
*/
import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    department: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    number:{ type :Number, required: true },

    // FIX: Add default role = "user"
    role: { type: String, enum: ["admin", "user"], default: "user" }
  },
  { timestamps: true }
);

export default mongoose.models.User || mongoose.model("User", userSchema);

/*
import { Schema, model, models } from "mongoose";

const userSchema = new Schema({
  name: String,
  email: { type: String, required: true, unique: true },
  password: String,
  department: String,
  phoneNo: String,

  role: { type: String, default: "user" }, // user / admin
});
ss
const User = models.User || model("User", userSchema);

export default User;
*/