import React, { useContext, useState } from 'react'
import Title from '../components/Title'
import { ShopContext } from '../context/ShopContext';
import { assets } from '../assets/frontend_assets/assets';
import { useNavigate } from 'react-router-dom';

function PlaceOrder() {

  const { cartItems, products, currency, delivery_fee, placeOrder } = useContext(ShopContext);

  const [method, setMethod] = useState('cod');
  const navigate = useNavigate();

  // 🔥 total calculate
  const getTotal = () => {
    let total = 0;

    for (const itemId in cartItems) {
      const product = products.find(
        p => p._id.toString() === itemId.toString()
      );

      if (!product) continue;

      for (const size in cartItems[itemId]) {
        total += product.price * cartItems[itemId][size];
      }
    }

    return total;
  };

  // 🔥 HANDLE ORDER
  const handleOrder = () => {

    if (Object.keys(cartItems).length === 0) {
      alert("Cart is empty");
      return;
    }

    // 👉 yahi main logic hai
    placeOrder();

    // 👉 navigate to order page
    navigate('/order');
  };

  return (
    <div className='flex flex-col sm:flex-row justify-between gap-16 pt-10 sm:pt-14 min-h-[80vh] border-t px-4 sm:px-10'>

      {/* LEFT */}
      <div className='flex flex-col gap-4 w-full sm:max-w-[500px]'>

        <div className='text-lg font-medium'>
          <Title text1={'DELIVERY'} text2={'INFORMATION'} />
        </div>

        <div className='flex gap-3'>
          <input className='border px-3 py-2 w-full rounded' placeholder='First name' />
          <input className='border px-3 py-2 w-full rounded' placeholder='Last name' />
        </div>

        <input className='border px-3 py-2 w-full rounded' placeholder='Email address' />
        <input className='border px-3 py-2 w-full rounded' placeholder='Street' />

        <div className='flex gap-3'>
          <input className='border px-3 py-2 w-full rounded' placeholder='City' />
          <input className='border px-3 py-2 w-full rounded' placeholder='State' />
        </div>

        <div className='flex gap-3'>
          <input className='border px-3 py-2 w-full rounded' placeholder='Zipcode' />
          <input className='border px-3 py-2 w-full rounded' placeholder='Country' />
        </div>

        <input className='border px-3 py-2 w-full rounded' placeholder='Phone' />

      </div>

      {/* RIGHT */}
      <div className='w-full sm:w-[350px]'>

        <div className='text-lg font-medium mb-4'>
          <Title text1={'CART'} text2={'TOTALS'} />
        </div>

        <div className='flex flex-col gap-3 text-sm bg-gray-50 p-4 rounded-lg'>

          <div className='flex justify-between'>
            <p>Subtotal</p>
            <p>{currency}{getTotal()}</p>
          </div>

          <div className='flex justify-between'>
            <p>Shipping Fee</p>
            <p>{currency}{delivery_fee}</p>
          </div>

          <hr />

          <div className='flex justify-between font-medium text-base'>
            <p>Total</p>
            <p>{currency}{getTotal() + delivery_fee}</p>
          </div>

        </div>

        {/* PAYMENT */}
        <div className='flex flex-col gap-3 mt-6'>

          <div onClick={() => setMethod('stripe')} className={`p-3 border rounded cursor-pointer ${method === 'stripe' ? 'border-black bg-gray-100' : ''}`}>
            Stripe
          </div>

          <div onClick={() => setMethod('razorpay')} className={`p-3 border rounded cursor-pointer ${method === 'razorpay' ? 'border-black bg-gray-100' : ''}`}>
            Razorpay
          </div>

          <div onClick={() => setMethod('cod')} className={`p-3 border rounded cursor-pointer ${method === 'cod' ? 'border-black bg-gray-100' : ''}`}>
            Cash on Delivery
          </div>

        </div>

        {/* 🔥 FINAL BUTTON */}
        <button
          onClick={handleOrder}
          className='w-full bg-black text-white py-3 mt-6 rounded-lg hover:bg-gray-800'
        >
          PROCEED TO PAYMENT
        </button>

      </div>

    </div>
  )
}

export default PlaceOrder;