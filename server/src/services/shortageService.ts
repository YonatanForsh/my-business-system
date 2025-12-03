import { shortageDTO } from "../dto/shortageDTO";
import ShortageModel from "../models/ShortageModel";
import userService from "./userService";

const getUsrShortage = async (userId: string) => {
  try {
    const user = await userService.userInDB(userId);
    const userShortage = await ShortageModel.find({ user: userId });
    return userShortage;
  } catch (error) {
    throw new Error("אירעה שגיאה בעת טעינת החוסרים");
  }
};

const addShortage = async (shortage: shortageDTO) => {
  try {
    const newShortage = new ShortageModel(shortage);
    return await newShortage.save();
  } catch (error) {
    throw new Error(`אירעה שגיאה בעת הוספת החוסר: ${error.message}`);
  }
};

const updateShortage = async (shortageId: string, shortage: shortageDTO) => {
  try {
    const updatedShortage = ShortageModel.findByIdAndUpdate(shortageId, shortage, { new: true });
    return updatedShortage;
  } catch (error) {
    throw new Error(`אירעה שגיאה בעת עדכון החוסר: ${error.message}`);
  }
};

const deleteShortage = async (shortageId: string) => {
  try {
        return await ShortageModel.findByIdAndDelete(shortageId);
    } catch (error) {
        throw new Error(`אירעה שגיאה בעת מחיקת החוסר: ${error.message}`);
    }
};

export default {
  getUsrShortage,
  addShortage,
  updateShortage,
  deleteShortage
};
