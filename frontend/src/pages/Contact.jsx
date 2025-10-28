import React from 'react'
import Title from '../components/Title'
import NewsLetterBox from '../components/NewsLetterBox'
import { assets } from '../assets/assets'
import { useLocation } from "react-router-dom";

const Contact = () => {
  const location = useLocation();
  const isActive = location.pathname === "/whatsapp" || "/email";

  return (
    <div>
      <div className='text-center text-2xl pt-10 border-t border-gray-300'>
        <Title text1={'CONTACT'} text2={'US'}/>
      </div>
      <div className='my-10 flex flex-col justify-center md:flex-row gap-10 mb-28'>
        <img className='w-full md:max-w-[450px] ' src={assets.contact} alt="" />
        <div className='flex flex-col justify-center items-start gap-6'>
          <p className='font-semibold text-xl text-gray-600'>Our Store</p>
          <p className='text-gray-500'>Jinnah Hall A UAF <br />Faisalabad, Pakistan</p>
          <p className='text-gray-500'>Tel: <a
              href="https://wa.me/923131647722?text=Hello%20I%20want%20more%20info%20about%20your%20store."
              target="_blank"
              rel="noopener noreferrer"
              className={`hover:underline ${
                isActive ? "active-navlink" : "inactive-navlink"
              }`}
            >
              +92-313-1647722
            </a></p>
          <p className='text-gray-500'>Email:<a
              href="mailto:khubaibashraf09@gmail.com"
              target="_blank"
              rel="noopener noreferrer"
              className={`hover:underline ${
                isActive ? "active-navlink" : "inactive-navlink"
              }`}
            >
              khubaibashraf09@gmail.com
            </a></p>
        </div>
      </div>
      <NewsLetterBox/>
    </div>
  )
}

export default Contact
