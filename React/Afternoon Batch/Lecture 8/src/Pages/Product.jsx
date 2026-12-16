import { useParams } from "react-router"
import products from "./Products";
const Product = () => {
  const { id } = useParams();
  const product = products.find((p) => p.id === parseInt(id));
  return (
    <div>
      <h1>Product {id}</h1>
      <p>{product?.name}</p>
      <p>{product?.price}</p>
      <p>{product?.description}</p>
    </div>
  );
};
export default Product;