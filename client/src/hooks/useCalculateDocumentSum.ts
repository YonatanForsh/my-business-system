import { useStoreSelector } from "../redux/store";
import { DocumentResponse } from "../redux/types/IDocument";

export const useCalculateDocumentSum = () => {
  const products = useStoreSelector((state) => state.product.products);

  return (document: DocumentResponse) => {
    let sum = 0;
    document.productList.forEach(product => {
      const productObject = products.find(p => p._id === product.productId);
      if (productObject) {
        sum += product.count * productObject.price;
      }
    });
    return sum;
  };
};
