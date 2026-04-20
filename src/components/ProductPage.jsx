import { useState } from 'react'

export default function ProductPage({product, add}) {
  const [amt, setAmt] = useState(1);
  function onChange(e) {
    setAmt(e.target.value);
  }
  function onClick() {
    add(amt);
  }
  return (
    <div className="productPage">
        <h2>{product.title}</h2>
        <p>{product.rating.rate} - {product.rating.count}</p>
        <img src={product.image} />
        <p>{product.price}</p>
        <p>{product.description}</p>
        <button onClick={onClick} className="addToCartBtn">Add To Cart</button>
        <input type="number" onChange={onChange} value={amt} className="amtInput"/>
    </div>
  )
}