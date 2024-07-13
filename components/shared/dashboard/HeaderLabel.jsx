import React, { useState } from 'react'
import { Button } from '@/components/ui/button';
import Image from 'next/image';
import Link from 'next/link';

import { motion } from "framer-motion"
import CloseButton from '@/public/dashboardIcons/close.svg';


export default function HeaderLabel ({Description, Name, bgColor = '#5647FF'}){
  const [isVisible, setVisible] = useState(true);

  const closePopup = () =>{
    setVisible(!isVisible)
  }
  return (
    <>
      {isVisible && (
        <motion.div
        whileHover={{ scale: 1.02, y:10 }}
        className="h-[200px] flex justify-between items-center p-[20px] text-white rounded-xl hover:shadow-2xl"
        style={{ background: bgColor }}
        >
            <div className="flex flex-col w-[637px]">
              <p className="text-[20px] font-medium">Welcome,</p>
              <p className="text-[40px] mb-[8px] font-[BricolageGrotesque] font-bold">{Name}</p>
              <p className="text-[16px]">{Description}</p>
            </div>
            <div className="flex flex-col items-end">
            <a onClick={closePopup}><Image src={CloseButton} height={40} width={40} alt="Close" className="cursor-pointer mt-[20px]" /></a>
            <Button className="bg-white text-black font-semibold w-[140px] mt-[91px] mb-[20px] hover:bg-black hover:text-white" rounded="lg">Update Profile</Button>
            </div>
        </motion.div>
      )}
    </>
  )
}
