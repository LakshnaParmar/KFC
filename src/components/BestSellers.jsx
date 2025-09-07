import React from 'react'
import dealOne from '../assets/dealOne.png'
import dealTwo from '../assets/dealTwo.png'
import dealThree from '../assets/dealThree.png'
import dealFour from '../assets/dealFour.png'
import priceTag from '../assets/priceTag.png'

const BestSellers = () => {

    const deals = [
        {
            id: 1,
            image: dealOne,
            title: 'Crispy Duo Box',
            desc: 'Turn up the fun with 5 pcs Hot & Crispy Chicken + 1 Large fries + 2...',
            price: '1350',

        },
        {
            id: 2,
            image: dealTwo,
            title: 'Xtreme Duo Box',
            desc: 'The irresistible combo of 2 Signature Zingers + 2 pcs Hot &...',
            price: '1560',

        },
        {
            id: 3,
            image: dealThree,
            title: 'Value Bucket',
            desc: 'Enjoy 9 pcs of our Signature Crispy Fried Chicken, hand-breaded in-...',
            price: '2050',

        },
        {
            id: 1,
            image: dealFour,
            title: 'Family Festival 3',
            desc: 'An ultimate meal for the fam. It includes 4 Zinger burgers + 4...',
            price: '2590',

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
                                 <img src={priceTag} alt="" className='w-[230px] h-[80px] ml-37 relative'/>
                                 <p className='absolute top-14 left-62 font-semibold'>Rs<span className='font-bold text-xl'>{item.price}</span></p>
                               </div>

                                <img src={item.image} alt="" className='w-60 m-auto' />
                            </div>
                        </div>
                    ))
                }
            </div>
        </div>
    )
}

export default BestSellers
