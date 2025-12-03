import { useStoreSelector } from "../redux/store";

export const useCustomerObject = () => {
    const customers = useStoreSelector((state) => state.customer.customers);
  
    return (customerId: string) => {
      return customers.find(customer => customer._id === customerId);
    };
  };