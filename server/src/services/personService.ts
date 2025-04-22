import PersonModel, { ITransaction } from "../models/PersonModel";
import { TransactionDTO } from "../dto/transactionDTO";
import { customerDTO, personDTO } from "../dto/personDTO";
import userService from "./userService";

const getUserPeopleByRole = async (userId: string, role: string) => {
  try {
    const user = await userService.userInDB(userId);
    const userPeople = await PersonModel.find({ user: userId, role: role }).lean();

    const returnPeople = userPeople.map((person) => {
      const customerDTO: customerDTO = {
        _id: person._id.toString(),
        name: person.name,
        phone: person.phone,
        email: person.email,
        note: person.note,
        balance: person.transactions?.length ? person.transactions.at(-1)?.balance ?? 0 : 0,
        transactions: person.transactions?.map(transaction => transaction as ITransaction)
      } 
      return customerDTO
    });
    return returnPeople;
  } catch (error) {
    throw new Error(`אירעה שגיאה בעת טעינת האובייקטים: ${error.message}`);
  }
};

const getUserCustomers = async (userId: string) => {
  try {
    await userService.userInDB(userId);
    const userPeople = await PersonModel.find({ user: userId, role: "customer" }).lean();
    const returnPeople = userPeople.map((person) => {
      const customerDTO: customerDTO = {
        _id: person._id.toString(),
        name: person.name,
        phone: person.phone,
        email: person.email,
        note: person.note,
        balance: person.transactions?.length ? person.transactions.at(-1)?.balance ?? 0 : 0,
        transactions: person.transactions?.map(transaction => transaction as ITransaction)
      } 
      return customerDTO
    });
    return returnPeople;
  } catch (error) {
    throw new Error(`אירעה שגיאה בעת טעינת הלקוחות: ${error.message}`);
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
    return await PersonModel.findByIdAndDelete(personId);
  } catch (error) {
    throw new Error(`אירעה שגיאה בעת מחיקת האובייקט: ${error.message}`);
  }
};

export default {
  getUserPeopleByRole,
  getUserCustomers,
  addPerson,
  updatePersonDetails,
  addTransaction,
  deletePerson,
};
