import { useEffect, useState } from 'react';
import { Outlet, Link } from 'react-router';

export default function App() {
  const [cartList, setCartlist] = useState([]);
  const [productList, setProductList] = useState([]);
  useEffect(() => {
    const fetchData = async () => await fetch("https://fakestoreapi.com/products")
      .then(resp => resp.json())
      .then(data => setProductList(data))
    fetchData();
  }, []);
  return (
    <>
      <ul className="navbar">
        <li><Link to="/home">Home</Link></li>
        <li><Link to="/shop">Shop</Link></li>
        <li><Link to="/cart">Cart</Link></li>
      </ul>
      <Outlet context={[cartList, setCartlist, productList]}/>
    </>
  )
}