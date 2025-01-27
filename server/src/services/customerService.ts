import { customerDTO } from "../dto/customerDTO";
import { customerTransactionDTO } from "../dto/customerTransactionDTO";
import CustomerModel from "../models/CustomerModel";

const getUserCustomers = async (userId: string) => {
    try {
        const userCustomers = await CustomerModel.find({ user: userId });
        return userCustomers;
    } catch (error) {
        throw Error("אירעה שגיאה בעת טעינת הלקוחות");
    }
};

const addCustomer = async (customer: customerDTO) => {
    try {
        const newCustomer = new CustomerModel(customer);
        return await newCustomer.save();
    } catch (error) {
        throw Error("אירעה שגיאה בעת הוספת לקוח");
    }
};

const updateCustomerDetails = async (customerId: string, customer: customerDTO) => {
    try {
        const customerFromDB = await CustomerModel.findByIdAndUpdate(customerId, customer);
        return customerFromDB;
    } catch (error) {
        throw Error("אירעה שגיאה בעת עדכון פרטי לקוח");
    }
};

const addCustomerTransaction = async (customerId: string, transaction: customerTransactionDTO) => {
    try {
        const customer = await CustomerModel.findById(customerId);
        if (!customer) {
            throw Error("לקוח לא נמצא");
        }
        const currentBalance = customer.transactions[-1].balance + transaction.credit - transaction.debt;
        transaction.balance = currentBalance;
        customer.transactions.push(transaction);
        return await customer.save();
    } catch (error) {
        throw Error("אירעה שגיאה בעת הוספת תנועה ללקוח");
    }
};

const deleteCustomer = async (customerId: string) => {
    try {
        const customer = await CustomerModel.findByIdAndDelete(customerId);
        return "לקוח נמחק לצמיתות"
    } catch (error) {
        throw Error("אירעה שגיאה בעת מחיקת לקוח")
    }
};

export default {
    getUserCustomers,
    addCustomer,
    updateCustomerDetails,
    addCustomerTransaction,
    deleteCustomer
};