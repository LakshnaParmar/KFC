import React from 'react'
import imgOne from '../assets/imgOne.png'
import imgTwo from '../assets/imgTwo.png'
import imgThree from '../assets/imgThree.jpg'
import imgFour from '../assets/imgFour.png'

const Show = () => {
    return (
        <div className='w-[100%] bg-black grid grid-cols-1 sm:grid-cols-1 lg:grid-cols-2 gap-6 px-30 py-15'>
           
                <div className='rounded-2xl'>
                    <img src={imgOne} alt="" className='rounded-2xl cursor-pointer' />
                </div>
                <div className='rounded-2xl'>
                    <img src={imgTwo} alt="" className='rounded-2xl cursor-pointer' />
                </div>

                <div className='rounded-2xl'>
                    <img src={imgThree} alt="" className='rounded-2xl cursor-pointer' />
                </div>

                <div className='rounded-2xl'>
                    <img src={imgFour} alt="" className='rounded-2xl cursor-pointer' />
                </div>
               
        </div>
    )
}

export default Show
