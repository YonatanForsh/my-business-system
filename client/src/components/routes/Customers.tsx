import { fetchAddCustomer, fetchDeleteCustomer, fetchUpdateCustomer } from "../../redux/fetchs/customerFetch";
import { useStoreDispatch, useStoreSelector } from "../../redux/store";
import { CustomerRequest, CustomerResponse } from "../../redux/types/ICustomer";
import { generateColumns } from "../../utils/tableUtils";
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
        columns={generateColumns(customers)}
        onSave={(customer) => dispatch(fetchAddCustomer(customer))}
        onUpdate={(customer) => {
          if (!user) return;
            dispatch(
              fetchUpdateCustomer({customer})
            );
          }
        }
        onDelete={(id) => dispatch(fetchDeleteCustomer(id))}
      ></DataTable>
    </>
  );
}
