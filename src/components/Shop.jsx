import { useOutletContext, useParams } from 'react-router';
import ProductCard from './ProductCard.jsx';
import ProductPage from './ProductPage.jsx';

export default function Shop() {
  const [cartList, setCartList, productList] = useOutletContext();
  const {itemId} = useParams();
  function addCart(prod) {
    const {title, price, image} = prod;
    return (amt = 1) => {
      if (amt > 0) {
        const temp = {...cartList};
        if (temp[title]) {
          temp[title].amt += +amt;
        } else {
          temp[title] = {price, image, amt}
        }
        setCartList(temp);

      }
    }
  }
  return itemId >= 0 ? 
  <ProductPage add={addCart(productList[itemId])} product={productList[itemId]}/> :
    <ul className="productCards">
      {productList.map((product) => {
        return (
          <li key={product.title} className="productCard">
              <ProductCard add={addCart(product)} product={product}/>
          </li>
        )
      })}
    </ul>
}