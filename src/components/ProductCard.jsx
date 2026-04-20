import { Link } from 'react-router';

export default function ProductCard({add, product}) {
  return (
    <>
      <Link to={`/shop/${product.id-1}`}>
        <img src={product.image}/>
        <p>{product.rating.rate}/5 stars</p>
        <p>${product.price}</p>
        <p>{product.title}</p>
      </Link>
      <button onClick={() => add(1)}>Add To Cart!</button>
    </>
  )
}