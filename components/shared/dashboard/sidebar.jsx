import React from 'react'

import Logo from '@/public/dashboardIcons/logo.png';
import Sidebarleft from '@/public/dashboardIcons/sidebar-left.svg';

import Image from "next/image";



export default function sidebar() {
  return (
    <>
        <div className="fixed top-0 left-0 h-full w-[300px] bg-white border-r border-gray-200 z-50">
            <div className="h-[104px] flex justify-between items-center border border-r-0 pl-[14px] pr-[14px]">
                <Image src={Logo} height={40} width={150} alt="Logo"  />
                <Image src={Sidebarleft} height={20} width={20} alt="Sidebar left" />
            </div>
        </div>
    </>
  )
}

