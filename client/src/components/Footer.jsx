import React from 'react'
import { assets } from '../assets/assets'

const Footer = () => {
  return (
    <div className='container px-4 2xl:px-20 mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 py-6 mt-20'>
      <img
        className='h-12 w-auto max-w-[230px] object-contain self-start sm:self-center'
        src={assets.logo}
        alt="CareerStack logo"
      />
     <p className='flex-1 sm:border-l border-gray-400 sm:pl-4 text-sm text-gray-500 w-full text-center sm:text-left'>Copyright @ Fardin Ahmad. All rights reserved.</p>
      <div className='flex gap-2.5'>
        <img width={38} src={assets.facebook_icon} alt="" />
        <img width={38} src={assets.twitter_icon} alt="" />
        <img width={38} src={assets.instagram_icon} alt="" />
      </div>
    </div>
  )
}

export default Footer
