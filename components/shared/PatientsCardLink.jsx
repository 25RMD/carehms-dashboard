"use client"

import React from 'react';
import { Button } from '../ui/button';
import Image from 'next/image';
import Link from 'next/link';

import { motion } from "framer-motion"



// Interface definition (remains the same in JavaScript)

export default function PatientCardLink({ icon: Icon, AltIcon, title, description, href, onClick }) {

  return (
    <div>
      <motion.div
        initial={{ y: 10 }}
        animate={{ y: 0 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.8 }}
      >
        <Link href={href} className='group flex flex-col hover:bg-[#4C3DFF] bg-[#FAFAFA] items-center justify-center p-5 rounded-xl hover:text-white shadow-lg'>
          <div className="h-8 w-8 mb-3 mt-[7.5rem] flex items-center justify-center hover:text-white ">
            <Image src={Icon} alt='icon' className="absolute text-3xl transition-opacity duration-200 ease-in-out group-hover:opacity-0"/>
            <Image src={AltIcon} alt='icon' className="text-3xl opacity-0 transition-opacity duration-200 ease-in-out group-hover:opacity-100"/>
          </div>
          <div className='flex flex-col items-center justify-center mb-5 font-[aeonik] text-black group-hover:text-white'>
            <h3 className="text-lg mb-3 text-[1.25rem] font-semibold text-center ">{title}</h3>
            <p className="max-w-[18.75rem] text-[14px] tracking-wide text-center font-thin ">{description}</p>
          </div>
        </Link>
      </motion.div>
    </div>
  );
}
