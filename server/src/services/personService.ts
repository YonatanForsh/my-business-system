import PersonModel from "../models/PersonModel";
import { TransactionDTO } from "../dto/transactionDTO";
import { personDTO } from "../dto/personDTO";
import userService from "./userService";

const getUserPeopleByRole = async (userId: string, role: string) => {
  try {
    const user = await userService.userInDB(userId);
    const userpersons = await PersonModel.find({ user: userId, role: role });
    return userpersons;
  } catch (error) {
    throw new Error(`אירעה שגיאה בעת טעינת האובייקטים: ${error.message}`);
  }
};

const addPerson = async (person: personDTO) => {
  try {
    const newperson = new PersonModel(person);
    return await newperson.save();
  } catch (error) {
    throw new Error(`אירעה שגיאה בעת הוספת האובייקט: ${error.message}`);
  }
};

const updatePersonDetails = async (personId: string, person: personDTO) => {
  try {
    const personFromDB = await PersonModel.findByIdAndUpdate(personId, person, {
      new: true,
    });
    return personFromDB;
  } catch (error) {
    throw new Error(`אירעה שגיאה בעת עדכון פרטי האובייקט: ${error.message}`);
  }
};

const addTransaction = async (
  personId: string,
  transaction: TransactionDTO
) => {
  try {
    const person = await PersonModel.findById(personId);
    if (!person) {
      throw new Error("אובייקט לא נמצא");
    }
    if (person.transactions.length === 0) {
      transaction.balance = transaction.credit - transaction.debt;
    } else {
      const currentBalance =
        person.transactions.at(-1).balance +
        transaction.credit -
        transaction.debt;
      transaction.balance = currentBalance;
    }
    person.transactions.push(transaction);
    return await person.save();
  } catch (error) {
    throw new Error(`אירעה שגיאה בעת הוספת תנועה: ${error.message}`);
  }
};

const deletePerson = async (personId: string) => {
  try {
    const person = await PersonModel.findByIdAndDelete(personId);
    return "אובייקט נמחק לצמיתות";
  } catch (error) {
    throw new Error(`אירעה שגיאה בעת מחיקת האובייקט: ${error.message}`);
  }
};

export default {
  getUserPeopleByRole,
  addPerson,
  updatePersonDetails,
  addTransaction,
  deletePerson,
};
