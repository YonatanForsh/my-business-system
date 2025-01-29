import { customerDTO } from "../dto/customerDTO";
import { customerTransactionDTO } from "../dto/customerTransactionDTO";
import CustomerModel from "../models/CustomerModel";

const getUserCustomers = async (userId: string) => {
    try {
        const userCustomers = await CustomerModel.find({ user: userId });
        return userCustomers;
    } catch (error) {
        throw new Error(`אירעה שגיאה בעת טעינת הלקוחות: ${error.message}`);
    }
};

const addCustomer = async (customer: customerDTO) => {
    try {
        const newCustomer = new CustomerModel(customer);
        return await newCustomer.save();
    } catch (error) {
        throw new Error(`אירעה שגיאה בעת הוספת לקוח: ${error.message}`);
    }
};

const updateCustomerDetails = async (customerId: string, customer: customerDTO) => {
    try {
        const customerFromDB = await CustomerModel.findByIdAndUpdate(customerId, customer, { new: true });
        return customerFromDB;
    } catch (error) {
        throw new Error(`אירעה שגיאה בעת עדכון פרטי לקוח: ${error.message}`);
    }
};

const addCustomerTransaction = async (customerId: string, transaction: customerTransactionDTO) => {
    try {
        const customer = await CustomerModel.findById(customerId);
        if (!customer) {
            throw new Error("לקוח לא נמצא");
        }
        if (customer.transactions.length === 0) {
            transaction.balance = transaction.credit - transaction.debt;
        } else {
            const currentBalance = customer.transactions.at(-1).balance + transaction.credit - transaction.debt;
            transaction.balance = currentBalance;
        }
        customer.transactions.push(transaction);
        return await customer.save();
    } catch (error) {
        throw new Error(`אירעה שגיאה בעת הוספת תנועה ללקוח: ${error.message}`);
    }
};

const deleteCustomer = async (customerId: string) => {
    try {
        const customer = await CustomerModel.findByIdAndDelete(customerId);
        return "לקוח נמחק לצמיתות"
    } catch (error) {
        throw new Error(`אירעה שגיאה בעת מחיקת לקוח: ${error.message}`);
    }
};

export default {
    getUserCustomers,
    addCustomer,
    updateCustomerDetails,
    addCustomerTransaction,
    deleteCustomer
};