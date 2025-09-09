import React from 'react'
import priceTag from '../assets/priceTag.png'
import bestseller1 from '../assets/bestseller1.png'
import bestseller2 from '../assets/bestseller2.png'
import bestseller3 from '../assets/bestseller3.png'
import bestseller4 from '../assets/bestseller4.png'
import bestseller5 from '../assets/bestseller5.png'

const BestSellers = () => {

    const deals = [
        {
            id: 1,
            image: bestseller1,
            title: 'Krunch Burger',
            price: '310',
        },
        {
            id: 2,
            image: bestseller2,
            title: 'Krunch Combo',
            price: '590',
        },
        {
            id: 3,
            image: bestseller3,
            title: 'Chicken & Chips',
            price: '620',
        },
        {
            id: 4,
            image: bestseller4,
            title: 'Hot Wings Bucket',
            price: '670',
        },
        {
            id: 5,
            image: bestseller5,
            title: 'Mighty Zinger',
            price: '770',
        },
    ]
    return (
        <div className='bg-black py-10'>
              <h2 className="text-3xl font-bold mb-6 px-6 text-white">
                BEST SELLERS
                <span className="block w-20 h-[2px] bg-red-600 mt-1"></span>
            </h2>
            <div className='flex justify-center items-center gap-5 w-[100%]  '>
                {
                    deals.map((item, id) => (
                        <div key={id} className='bg-neutral-900 border-2 w-85 my-5 rounded'>
                            <div className='flex gap-2 justify-center'>
                                <div className='bg-red-700 h-6 w-4'></div>
                                <div className='bg-red-700 h-6 w-4'></div>
                                <div className='bg-red-700 h-6 w-4'></div>
                            </div>
                            <div className='text-white relative'>
                                <h1 className='font-bold mx-3 mt-2 text-xl'>{item.title}</h1>
                               <div>
                       
                                 <p className='absolute top-14 left-[75%] font-semibold'>Rs<span className='font-bold text-xl'>{item.price}</span></p>
                               </div>
                                <img src={item.image} alt="" className='w-[100%] m-auto' />
                            </div>
                        </div>
                    ))
                }
            </div>
        </div>
    )
}

export default BestSellers
