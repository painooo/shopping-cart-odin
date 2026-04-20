# Pages
- /home or /
  - Just a home page nothing more
- /shop
  - Where products will be displayed
- /cart
  - Displays list of items we added to cart
```
import { createBrowserRouter } from "react-router";
import Home from "./components/Home.jsx";
import Shop from "./components/Shop.jsx";
import Cart from "./components/Cart.jsx";
// Will be removed (Sorta lazy tho)

const router = createBrowserRouter([
  {
    element: <App />,
    children: [
      {
        index: true,
        path: "/home",
        element: <Home />,
      },
      {
        path: "/shop",
        element: <Shop />,
      }, 
      {
        path: "/cart",
        element: <Cart />
      },
    ],
  }, 
]);

export default router
```
# Page Layout
1. Navigation bar **always** on top
2. Page content just below NavBar
    - Home
        1. About us page (All hail lorem ipsum)
    - Shop
        1. Grid of individual product cards that contains:
            - Rating
            - Price
            - Image
            - Title
            - Add To Cart btn
        2. On click item URL appends item id
        3. User receives product page with:
            - Rating
            - Price
            - Image
            - Title
            - **Desc**
            - Add To Cart btn
    - Cart
        1. Displays a list Top Down of items we added to cart
        2. Bottom displays price total & Buy btn (js clears list)
# Components
- App
  - Reponsible for organizing data (being parent of the outlets)
  - Contains (raised state) `const [cartList, setCartList] = useState({})`
  - Setup state: `const [productList, setProductList] = useState([]])`
  - Fetches all products from https://fakestoreapi.com/products 
    - Uses useEffect and setProductList to store data
  - Returns a navbar containing list of links to other pages via **Link** and
  - `<Outlet context={{cartList, setCartList, productList}} />`

- Home
  - Responsible for displaying Lorem Ipsum text

- Shop
  - Responsible for displaying (all things) shop items
  - Unpack context: `const {cartList, setCartList, productList} = useOutletContext()`
  - Fetch params: `const itemId = useParams()`
  - Returns a ul and iterates productList as ProductCard as li which takes addCart(product)
  - ^^ Unless `itemId >= 0` where it'll then return ProductPage (Component) with `productList[itemId]` and addCart(product)
  ```
  function addCart(product) {
    const product = product;
    return (amt = 1) {
      if (amt > 0) {
        const temp = {...cartList}
        if (temp[product.title]) {
          temp[product.title].amt += amt
        } else {
          temp[product.title] = {product, amt}
        }
        setCartList(temp);
      }
    } 
  }
  ```

- ProductCard
  - Responsible for displaying partial product w/ functionality
  - Takes in product details & add()
  - Add to Cart runs: `add(1)`
  - Returns item card

- ProductPage
  - Responsible for displaying entirety of product w/ functionality
  - Takes in product details & add()
  - `const [amt, setAmt] = useState(0)`
  - onClick of Add To Cart add(amt)
  - returns details, Add To Cart, and amt number input next to btn

- Cart
  - Responsible for displaying cart
  - Unpack context: `const {cartList, setCartList} = useOutletContext()`
  - Returns each item in cartlist in a li in a ul and "Buy!" btn (which clears cartlist)

**Sample product:**

```
{
  "id":1,
  "title":"Fjallraven - Foldsack No. 1 Backpack, Fits 15 Laptops",
  "price":109.95,
  "description":"Your perfect pack for everyday use and walks in the forest. Stash your laptop (up to 15 inches) in the padded sleeve, your everyday",
  "category":"men's clothing",
  "image":"https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_t.png",
  "rating":{
    "rate":3.9,  
    "count":120
    }
}
```
