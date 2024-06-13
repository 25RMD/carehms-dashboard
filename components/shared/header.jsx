import React from 'react'
import care from '../../public/carelogo.svg'
import close from '../../public/close.svg'
import Image from 'next/image'
import Link from 'next/link'



const header = () => {
  return (
    <div className='w-full h-[7rem] flex justify-between pl-[100px] pr-[100px] pb-[32px] pt-[32px]'>
      <div>
        <a href='/dashboard/login-admin'>
          <Image src={care} alt="care hms logo"></Image>
        </a>
      </div>
      <div>
        <Link href='/dashboard/login-admin'>
          <Image src={close} alt="close button "></Image>
        </Link>
      </div>
    </div>
  )
}

export default header