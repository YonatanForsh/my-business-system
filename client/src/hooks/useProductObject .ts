import { useStoreSelector } from "../redux/store";

export const useProductObject = () => {
  const products = useStoreSelector((state) => state.product.products);

  return (productId: string) => {
    return products.find(product => product._id === productId);
  };
};