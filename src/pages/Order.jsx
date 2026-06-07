import React, { useContext } from 'react'
import { ShopContext } from '../context/ShopContext'
import Title from '../components/Title';

function Order() {

  const { orders, currency, cancelOrder } = useContext(ShopContext);

  return (
    <div className='border-t pt-16'>

      <div className='text-2xl mb-6'>
        <Title text1={'MY'} text2={'ORDERS'} />
      </div>

      <div>

        {
          orders.length === 0 ? (
            <p className='text-gray-500'>No Orders Yet</p>
          ) : (

            orders.map((item, index) => (

              <div key={index} className='border-t py-4 flex flex-col md:flex-row md:items-center md:justify-between gap-4'>

                {/* LEFT SIDE */}
                <div className='flex items-start gap-6 text-sm'>

                  <img className='w-16 sm:w-20' src={item.image[0]} alt='' />

                  <div>
                    <p className='sm:text-base font-medium'>{item.name}</p>

                    <div className='flex items-center gap-3 text-base text-gray-700'>
                      <p className='text-lg'>{currency}{item.price}</p>
                      <p>Quantity: {item.quantity}</p>
                      <p>Size: {item.size}</p>
                    </div>

                    <p className='mt-2'>
                      Date: <span className='text-gray-400'>{item.date}</span>
                    </p>
                  </div>
                </div>

                {/* RIGHT SIDE */}
                <div className='md:w-1/2 flex justify-between items-center'>

                  <div className='flex items-center gap-2'>
                    <p className='min-w-2 h-2 rounded-full bg-green-500'></p>
                    <p className='text-sm md:text-base'>Ready to ship</p>
                  </div>

                  <div className='flex gap-3'>
                    <button className='border px-4 py-2 text-sm rounded-sm'>
                      Track Order
                    </button>

                    {/* 🔥 CANCEL BUTTON */}
                    <button
                      onClick={() => cancelOrder(index)}
                      className='border px-4 py-2 text-sm rounded-sm text-red-500'
                    >
                      Cancel
                    </button>
                  </div>

                </div>

              </div>

            ))

          )
        }

      </div>

    </div>
  )
}

export default Order;