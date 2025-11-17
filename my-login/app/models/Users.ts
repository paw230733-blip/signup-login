import mongoose, { Schema, Document } from "mongoose";
import bcrypt from "bcryptjs";

export interface IUser extends Document {
  name: string;
  department: string;
  emailId: string;
  password: string;
  phoneNo: string;
  otp?: string;
  comparePassword(candidatePassword: string): Promise<boolean>;
} 
/*
 export interfact IuUser extedns Document{
  name :string'
   department : string ;
    emailId:string;
     password:stirng;
      phoneNO:string;
      otp?:string;
      comparepassword (candidatePassword :sting ): promise <boolean>;
}
      
*/

const userSchema = new Schema<IUser>(
  {
    name: { type: String, required: true },
    department: { type: String, required: true },
    emailId: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    phoneNo: { type: String, required: true },
    otp: { type: String },
  },
  { timestamps: true }
);

// Hash password before saving
userSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next();
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

userSchema.methods.comparePassword = function (candidatePassword: string) {
  return bcrypt.compare(candidatePassword, this.password);
};

export default mongoose.models.User || mongoose.model<IUser>("User", userSchema);
