import React from 'react'
import { MdInsights } from 'react-icons/md'

interface Ivalue {
  vector : React.ReactNode
  text : string
  subtext : string
}

function Value({vector , text , subtext} : Ivalue) {
  return (
    <div className='flex items-center gap-5 w-full '>
      <div className='w-2 h-[54px] bg-[#9560AE] rounded-full  ' />
      <div className='bg-[#AF87C2]/13 rounded-xl flex items-center gap-5 py-4 px-6 w-full'>
          {vector}
          <span className='text-[#622E7B] font-medium text-[20px]'>{text}</span>
          <span className='text-[#25112E]/75'> {subtext} </span>
      </div>
    </div>
  )
}

export default Value