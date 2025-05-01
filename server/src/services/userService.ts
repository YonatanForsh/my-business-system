import { compare, hash } from "bcrypt";
import { userDTO } from "../dto/userDTO";
import { loginDTO } from "../dto/loginDTO";
import UserModel from "../models/UserModel";
import jwt from "jsonwebtoken";

const createUser = async (user: userDTO) => {
  try {
    if (!user.name || !user.password || !user.phone || !user.email || !user.isAdmin) {
      throw Error("יש למלא את כל השדות");
    }
    user.password = await hash(user.password, 10);
    const newUser = new UserModel(user);
    return await newUser.save();
  } catch (error) {
    throw new Error(`אירעה שגיאה בעת יצירת המשתמש: ${error.message}`);
  }
};

const updateUserDetails = async (userId: string, user: userDTO) => {
  try {
    if (!user.name || !user.password || !user.phone || !user.email || !user.isAdmin) {
      throw Error("יש למלא את כל השדות");
    }
    user.password = await hash(user.password, 10);
    const updatedUser = UserModel.findByIdAndUpdate(userId, user, { new: true })
    return updatedUser
  } catch (error) {
    throw new Error(`אירעה שגיאה בעת עדכון פרטי המשתמש: ${error.message}`)
  }
};

const userLogin = async (user: loginDTO) => {
  try {
    validateUser(user);
    const userFromDB = await getUserFromDB(user.name);
    await comparePasswords(user.password, userFromDB.password);
    const payload = {
      id: userFromDB._id,
      companyName: userFromDB.companyName,
      companyNumber: userFromDB.companyNumber,
      address: userFromDB.address,
      phone: userFromDB.phone,
      email: userFromDB.email,
      logo: userFromDB.logo,
      isAdmin: userFromDB.isAdmin,
    };
    const token = generateToken(payload);
    const { password, ...userWithoutPassword } = userFromDB.toObject();
    return { token, ...userWithoutPassword };
  } catch (error) {
    throw new Error(`אירעה שגיאה בעת הכניסה למערכת: ${error.message}`);
  }
};

const deleteUser = async (userId: string) => {
  try {
    const user = await userInDB(userId);
    return await UserModel.findByIdAndDelete(userId);
  } catch (error) {
    throw new Error(`אירעה שגיאה בעת מחיקת המשתמש: ${error.message}`);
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

const userInDB = async (userId: string) => {
  const user = await UserModel.findById(userId);
  if (!user) {
    throw new Error("משתמש לא קיים במערכת");
  }
  return user;
};

export default {
  createUser,
  updateUserDetails,
  userLogin,
  deleteUser,
  userInDB
};
