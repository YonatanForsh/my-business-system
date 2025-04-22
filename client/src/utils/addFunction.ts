import { CustomerForm } from "../redux/types/ICustomer";
import { ProductForm } from "../redux/types/IProduct";
import { ProviderForm } from "../redux/types/IProvider";

export const handleAddCustomer = async (user: string, customerForm: CustomerForm) => {
    const customerForDB = {
        ...customerForm,
        user: user,
        role: "customer",
        transactions: []
    }
    return customerForDB;
}

export const handleAddProvider = async (user: string, providerForm: ProviderForm) => {
    const providerForDB = {
        ...providerForm,
        user: user,
        role: "provider",
        transactions: []
    }
    return providerForDB;
}

export const handleAddProduct = async (user: string, productForm: ProductForm) => {
    const productForDB = {
        ...productForm,
        user: user
    }
    return productForDB;
}