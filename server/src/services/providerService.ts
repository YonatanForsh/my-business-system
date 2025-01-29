import { providerDTO } from "../dto/providerDTO";
import { providerTransactionDTO } from "../dto/providerTransactionDTO";
import ProviderModel from "../models/ProviderModel";

const getUserProviders = async (userId: string) => {
    try {
        const providers = await ProviderModel.find({ user: userId });
        return providers;
    } catch (error) {
        throw new Error(`אירעה שגיאה בעת טעינת הספקים: ${error.message}`);
    }
};

const addProvider = async (provider: providerDTO) => {
    try {
        const newProvider = new ProviderModel(provider);
        return await newProvider.save();
    } catch (error) {
        throw new Error(`אירעה שגיאה בעת יצירת הספק: ${error.message}`);
    }
};

const updateProviderDetails = async (providerId: string, provider: providerDTO) => {
    try {
        const updatedProvider = await ProviderModel.findByIdAndUpdate(providerId, provider, { new: true });
        return updatedProvider;
    } catch (error) {
        throw new Error(`אירעה שגיאה בעת עדכון פרטי הספק: ${error.message}`);
    }
};

const addProviderTransaction = async (providerId: string, transaction: providerTransactionDTO) => {
    try {
        const provider = await ProviderModel.findById(providerId);
        if (!provider) {
            throw new Error("ספק לא נמצא");
        }
        if (provider.transactions.length === 0) {
            transaction.balance = transaction.credit - transaction.debt;
        } else {
            const currentBalance = provider.transactions.at(-1).balance + transaction.credit - transaction.debt;
            transaction.balance = currentBalance;
        }
        provider.transactions.push(transaction);
        return await provider.save();
    } catch (error) {
        throw new Error(`אירעה שגיאה בעת הוספת תנועה: ${error.message}`);
    }
};

const deleteProvider = async (providerId: string) => {
    try {
        const provider = await ProviderModel.findByIdAndDelete(providerId);
        return "ספק נמחק לצמיתות";
    } catch (error) {
        throw new Error(`אירעה שגיאה בעת מחיקת הספק: ${error.message}`);
    }
};

export default {
    getUserProviders,
    addProvider,
    updateProviderDetails,
    addProviderTransaction,
    deleteProvider
};