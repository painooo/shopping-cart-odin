import { useOutletContext } from "react-router";

export default function Cart() {
  const [cartList, setCartList] = useOutletContext();
  const result = [];
  let sum = 0;
  for (const title of Object.keys(cartList)) {
    const {image, price, amt} = cartList[title];
    let realTotal = Math.round((price*amt)*100)/100;
    sum += realTotal
    result.push((
      <li key={title} className="cartItem">
        <img src={image} />
        <p>{title}</p>
        <p>{amt}</p>
        <p>${realTotal}</p>
      </li>
    ))
  }
  function onClick() {
    setCartList([]);
  }
  return (
    <>
      <ul className="cartItems">
        {result.map(product => product)}
      </ul>
      <p>Total: ${Math.round((sum)*100)/100}</p>
      <button onClick={onClick} className="buyBtn">Buy!</button>
      <button onClick={onClick} className="clearBtn">Clear</button>
    </>
  )
}