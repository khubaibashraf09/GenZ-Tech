import React, { useState } from 'react'

const NewsLetterBox = () => {
    const [email, setEmail] = useState("");
    let handleInputchange = (event) => {
        setEmail(event.target.value)
    }
    const onSubmitHandler = () => {
        event.preventDefault();
        setEmail("");
    }

  return (
    <div className='text-center mb-20'>
      <p className='text-2xl text-gray-800 font-medium'>Subscribe now & get 20% off</p>
      <p className='text-gray-400 my-4'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Ducimus, nam.</p>

      <form action="" onSubmit={onSubmitHandler} className='w-full sm:w-1/2 flex items-center gap-3 mx-auto my-6 border pl-3'>
        <input type="email" value={email} onChange={handleInputchange} name="" className='w-full sm:flex-1 outline-none' id="" placeholder='Enter your Email' required/>
        <button type='submit' className='bg-black text-white text-xs px-10 py-4 cursor-pointer'>SUBCRIBE</button>
      </form>
    </div>
  )
}

export default NewsLetterBox
