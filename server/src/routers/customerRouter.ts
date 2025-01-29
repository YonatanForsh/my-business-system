import { Router } from "express";
import { addCustomer, addCustomerTransaction, deleteCustomer, getUserCustomers, updateCustomerDetails } from "../controllers/customerController";

const customerRouter = Router();

customerRouter.get("/:userId", getUserCustomers);
customerRouter.post("/", addCustomer);
customerRouter.put("/:customerId", updateCustomerDetails);
customerRouter.post("/transaction/:customerId", addCustomerTransaction);
customerRouter.delete("/:customerId", deleteCustomer);

export default customerRouter;
