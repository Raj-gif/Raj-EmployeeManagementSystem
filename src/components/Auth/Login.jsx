import React from 'react'
import { useState } from 'react';

const Login = ({handleLogin}) => {
const [email,setEmail] = useState('');
const [password , setPassword] = useState('');
    const submitHandler = (e) => {
        e.preventDefault();
       handleLogin(email,password)
        setEmail('');
        setPassword('');

    }
  return (
    <div className='flex h-screen w-screen items-center justify-center'>
      <div className='border-2 border-emrald-600 p-20 rounded-xl' >
        <form className='flex flex-col items-center justify-center' onSubmit={(e) => {
                submitHandler(e)
               }}>
               
             <input value={email} onChange={(e) => {
                setEmail(e.target.value)
            }} required className=' text-white border-2 outline-none bg-transparent border-emrald-600 py-3 px-5 text-xl rounded-full' type="email" placeholder='Enter Your email' />
            <input value={password} onChange={(e) => {
                setPassword(e.target.value)
            }} required className='text-white  border-2 outline-none bg-transparent mt-3 border-emrald-600 py-3 px-5 text-xl rounded-full' type="password" placeholder='Enter password' />
            <button className='mt-5 border-none outline-none hover:bg-emerald-700 font-semibold text-lg  py-2 px-8 bg-emerald-600  rounded-full'>Log in</button>
        </form>
      </div>
    </div>
  )
}

export default Login
