import mongoose, { ObjectId, Schema } from "mongoose";

export interface IUser extends Document {
  name: string;
  companyName: string;
  companyNumber: string;
  address: string;
  password: string;
  phone: string;
  email: string;
  logo: string | null;
  isAdmin: boolean;
}

const userSchema = new Schema<IUser>({
  name: {
    type: String,
    unique: true,
    required: true,
    minlength: 5,
  },
  companyName: {
    type: String,
    required: true,
  },
  companyNumber: {
    type: String,
    required: true,
  },
  address: {
    type: String,
  },
  password: {
    type: String,
    required: true,
    minlength: 4,
  },
  phone: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    validate: {
      validator: (value: string) => {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
      },
      message: "Invalid email format",
    },
  },
  logo: {
    type: String,
    required: false,
  },
  isAdmin: {
    type: Boolean,
    required: true,
  },
});

export default mongoose.model<IUser>("user", userSchema);
