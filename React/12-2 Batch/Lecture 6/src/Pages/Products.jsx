import { useState } from 'react';
import { useEffect } from 'react';
import { useParams } from 'react-router';

const Products = () => {
  const [product, setProduct] = useState({});
  const { id } = useParams();
  useEffect(() => {
    async function getData() {
      const res = await fetch(`https://fakestoreapi.com/products/${id}`);
      const data = await res.json();
      setProduct(data);
    }
    getData();
  });
  return (
    <div>
      <img src={product.image} alt={product.title} />
      <div>{product.title}</div>
      <div>{product.price}</div>
      <div>{product.description}</div>
    </div>
  );
};
export default Products;
