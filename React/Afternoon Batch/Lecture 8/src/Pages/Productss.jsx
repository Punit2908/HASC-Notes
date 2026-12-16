import products from './Products';

const Productss = () => {
  console.log(products);
  return (
    <div>
      {products.map((product) => (
        <div key={product.id}>
          <h1>{product.name}</h1>
          <p>{product.price}</p>
          <p>{product.description}</p>
          <button>Buy Now</button>
        </div>
      ))}
    </div>
  );
};
export default Productss;
