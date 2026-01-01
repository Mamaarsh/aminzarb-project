import Image, { StaticImageData } from 'next/image'
import React from 'react'

interface IWorkCart {
  imageSrc : string | StaticImageData;
  title : string;
}

function WorkCart({ imageSrc , title} : IWorkCart) {
  return (
    <div className='w-[400px] px-4 py-6 rounded-3xl bg-[#FAFAFA] flex flex-col items-center justify-center gap-4 cursor-pointer hover:scale-105 hover:shadow-lg transition-all duration-300'>
      <Image src={imageSrc} alt='image' />  
      <span className='text-[#4B4B4B] font-medium'>
        {title}
      </span>
    </div>
  )
}

export default WorkCart