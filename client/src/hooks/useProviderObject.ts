import { useStoreSelector } from "../redux/store";

export const useProviderObject = () => {
    const providers = useStoreSelector((state) => state.provider.providers);
  
    return (providerId: string) => {
      return providers.find(provider => provider._id === providerId);
    };
  };