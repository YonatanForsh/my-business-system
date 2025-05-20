import { useStoreDispatch, useStoreSelector } from "../../redux/store";
import DataTable from "../table/GenericTable";
import { ProviderRequest, ProviderResponse } from "../../redux/types/IProvider";
import {
  fetchAddProvider,
  fetchDeleteProvider,
  fetchUpdateProvider,
} from "../../redux/fetchs/providerFetch";
import { generateColumns } from "../../utils/tableUtils";

export default function Providers() {
  const dispatch = useStoreDispatch();
  const user = useStoreSelector((state) => state.user.user);
  const providers = useStoreSelector((state) => state.provider.providers);

  return (
    <>
      <h2>ספקים</h2>
      <DataTable<ProviderResponse, ProviderRequest>
        data={providers}
        columns={generateColumns(providers)}
        onSave={(provider) => dispatch(fetchAddProvider(provider))}
        onUpdate={(provider) => {
          if (!user) return;
          dispatch(
            fetchUpdateProvider({provider})
          )
         }
        }
        onDelete={(id) => dispatch(fetchDeleteProvider(id))}
      ></DataTable>
    </>
  );
}
