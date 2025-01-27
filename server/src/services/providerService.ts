import { providerDTO } from "../dto/providerDTO";
import { providerTransactionDTO } from "../dto/providerTransactionDTO";
import ProviderModel from "../models/ProviderModel";

const getUserProviders = async (userId: string) => {
    try {
        const providers = await ProviderModel.find({ user: userId });
        return providers;
    } catch (error) {
        throw new Error("אירעה שגיאה בעת טעינת ספקים");
    }
};

const addProvider = async (provider: providerDTO) => {
    try {
        const newProvider = new ProviderModel(provider);
        return await newProvider.save();
    } catch (error) {
        throw new Error("אירעה שגיאה בעת יצירת ספק");
    }
};

const updateProviderDetails = async (providerId: string, provider: providerDTO) => {
    try {
        const updatedProvider = await ProviderModel.findByIdAndUpdate(providerId, provider);
        return updatedProvider;
    } catch (error) {
        throw new Error("אירעה שגיאה בעת עדכון ספק");
    }
};

const addProviderTransaction = async (providerId: string, transaction: providerTransactionDTO) => {
    try {
        const provider = await ProviderModel.findById(providerId);
        if (!provider) {
            throw new Error("ספק לא נמצא");
        }
        const currentBalance = provider.transactions[-1].balance + transaction.credit - transaction.debt;
        transaction.balance = currentBalance;
        provider.transactions.push(transaction);
        return await provider.save();
    } catch (error) {
        throw new Error("אירעה שגיאה בעת הוספת תנועה לספק");
    }
};

const deleteProvider = async (providerId: string) => {
    try {
        const provider = await ProviderModel.findByIdAndDelete(providerId);
        return "ספק נמחק לצמיתות";
    } catch (error) {
        throw new Error("אירעה שגיאה בעת מחיקת ספק");
    }
};

export default {
    getUserProviders,
    addProvider,
    updateProviderDetails,
    addProviderTransaction,
    deleteProvider
};