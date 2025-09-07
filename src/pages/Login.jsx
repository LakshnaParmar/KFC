import React from 'react'
// import Navbar from '../components/Navbar'

const Login = () => {
    return (
        <>
            {/* <Navbar /> */}
            <div className='bg-black flex justify-center items-center'>
                <div className='bg-neutral-900 w-[900px] h-[400px] flex justify-evenly'>
                    <div className='border-2'>
                        x
                    </div>
                    <div className='border-2'>
                        <h1 className='text-white text-3xl my-5 '>Welcome!</h1>
                        <div className='bg-neutral-800'>
                            <p>Phone Number (3xxxxxxxxxx)</p>
                            <form>
                                <label htmlFor="number">92+ |</label> <input type="number" className='border-none overflow-hidden ' />
                            </form>
                            <button className='bg-rose-950'>LOGIN</button>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Login
