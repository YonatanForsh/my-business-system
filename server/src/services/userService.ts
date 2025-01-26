import { compare, hash } from "bcrypt";
import { userDTO } from "../dto/userDTO";
import { loginDTO } from "../dto/loginDTO";
import UserModel from "../models/UserModel";
import jwt from "jsonwebtoken";

const createUser = async (user: userDTO) => {
  try {
    if (!user.name || !user.password || !user.phone || !user.email) {
      throw Error("יש למלא את כל השדות");
    }
    user.password = await hash(user.password, 10);
    const newUser = new UserModel(user);
    return await newUser.save();
  } catch (error) {
    console.log(error, "אירעה שגיאה בעת יצירת המשתמש");
  }
};

const userLogin = async (user: loginDTO) => {
  try {
    validateUser(user);
    const userFromDB = await getUserFromDB(user.name);
    await comparePasswords(user.password, userFromDB.password);
    const payload = {
      id: userFromDB._id,
      phone: userFromDB.phone,
      email: userFromDB.email,
      logo: userFromDB.logo,
      isAdmin: userFromDB.isAdmin,
    };
    const token = generateToken(payload);
    const { password, ...userWithoutPassword } = userFromDB.toObject();
    return { token, ...userWithoutPassword };
  } catch (error) {
    console.log(error || "אירעה שגיאה בכניסה למערכת. נסה שנית");
    throw error;
  }
};

const validateUser = (user: loginDTO) => {
  if (!user.name || !user.password) {
    throw new Error("יש למלא את כל השדות");
  }
};

const getUserFromDB = async (name: string) => {
  const user = await UserModel.findOne({ name });
  if (!user) {
    throw new Error("שם משתמש לא קיים במערכת");
  }
  return user;
};

const comparePasswords = async (inputPassword: string, dbPassword: string) => {
  const match = await compare(inputPassword, dbPassword);
  if (!match) {
    throw new Error("סיסמא שגויה");
  }
};

const generateToken = (payload: any) => {
  return jwt.sign(payload, process.env.JWT_SECRETKEY!, { expiresIn: "1h" });
};

const getUserTasks = async (userId: string) => {
  try {
    const user = await UserModel.findById(userId);
    return user?.tasks;
  } catch (error) {
    throw Error("אירעה שגיאה בעת טעינת המשימות");
  }
};

export default {
  createUser,
  userLogin,
  getUserTasks
};
