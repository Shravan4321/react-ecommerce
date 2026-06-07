import { createContext, useState, useEffect } from "react";
import { products } from "../assets/frontend_assets/assets";

export const ShopContext = createContext();

const ShopContextProvider = (props) => {

  const currency = '$';
  const delivery_fee = 10;

  const [search, setSearch] = useState('');
  const [showSearch, setShowSearch] = useState(false);
  const [cartItems, setCartItems] = useState({});

  // ✅ Orders
  const [orders, setOrders] = useState([]);

  // 🔥 LOAD orders (refresh ke baad bhi)
  useEffect(() => {
    const savedOrders = localStorage.getItem("orders");
    if (savedOrders) {
      setOrders(JSON.parse(savedOrders));
    }
  }, []);

  // 🔥 SAVE orders
  useEffect(() => {
    localStorage.setItem("orders", JSON.stringify(orders));
  }, [orders]);

  // ADD TO CART
  const addToCart = (itemId, size) => {
    if (!size) {
      alert("Please select size");
      return;
    }

    let cartData = structuredClone(cartItems);

    if (cartData[itemId]) {
      if (cartData[itemId][size]) {
        cartData[itemId][size] += 1;
      } else {
        cartData[itemId][size] = 1;
      }
    } else {
      cartData[itemId] = {};
      cartData[itemId][size] = 1;
    }

    setCartItems(cartData);
  };

  // UPDATE QUANTITY
  const updateQuantity = (itemId, size, quantity) => {
    let cartData = structuredClone(cartItems);

    if (cartData[itemId] && cartData[itemId][size]) {
      cartData[itemId][size] = quantity;
    }

    setCartItems(cartData);
  };

  // REMOVE ITEM
  const removeFromCart = (itemId, size) => {
    let cartData = structuredClone(cartItems);

    if (cartData[itemId] && cartData[itemId][size]) {
      delete cartData[itemId][size];

      if (Object.keys(cartData[itemId]).length === 0) {
        delete cartData[itemId];
      }
    }

    setCartItems(cartData);
  };

  // CART COUNT
  const getCartCount = () => {
    let totalCount = 0;

    for (const itemId in cartItems) {
      for (const size in cartItems[itemId]) {
        totalCount += cartItems[itemId][size];
      }
    }

    return totalCount;
  };

  // 🔥 PLACE ORDER
  const placeOrder = () => {
    let orderData = [];

    for (const itemId in cartItems) {
      const product = products.find(
        p => p._id.toString() === itemId.toString()
      );

      if (!product) continue;

      for (const size in cartItems[itemId]) {
        orderData.push({
          ...product,
          size,
          quantity: cartItems[itemId][size],
          date: new Date().toDateString()
        });
      }
    }

    setOrders(prev => [...prev, ...orderData]); // ✅ important
    setCartItems({});
  };

  // 🔥 CANCEL ORDER
  const cancelOrder = (indexToDelete) => {
    const updatedOrders = orders.filter((_, index) => index !== indexToDelete);
    setOrders(updatedOrders);
  };

  const value = {
    products,
    currency,
    delivery_fee,
    search,
    setSearch,
    showSearch,
    setShowSearch,
    cartItems,
    addToCart,
    updateQuantity,
    removeFromCart,
    getCartCount,

    // 👇 ORDERS
    orders,
    placeOrder,
    cancelOrder
  };

  return (
    <ShopContext.Provider value={value}>
      {props.children}
    </ShopContext.Provider>
  );
};

export default ShopContextProvider;