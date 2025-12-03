import {
  fetchAddCustomer,
  fetchDeleteCustomer,
  fetchUpdateCustomer,
} from "../../redux/fetchs/customerFetch";
import { useStoreDispatch, useStoreSelector } from "../../redux/store";
import { CustomerRequest, CustomerResponse } from "../../types/ICustomer";
import { customerFields } from "../../utils/itemsUtils";
import DataTable from "../table/GenericTable";

export default function Customers() {
  const dispatch = useStoreDispatch();
  const user = useStoreSelector((state) => state.user.user);
  const customers = useStoreSelector((state) => state.customer.customers);

  return (
    <>
      <h2>לקוחות</h2>
      <DataTable<CustomerResponse, CustomerRequest>
        data={customers}
        fields={customerFields}
        onSave={(customer) => dispatch(fetchAddCustomer(customer))}
        onUpdate={(customer) => {
          if (!user) return;
          dispatch(fetchUpdateCustomer({ customer }));
        }}
        onDelete={(id) => dispatch(fetchDeleteCustomer(id))}
      ></DataTable>
    </>
  );
}
