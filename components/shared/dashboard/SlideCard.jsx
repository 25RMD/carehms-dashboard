"use client"

import { Button } from '../../ui/button';
import Image from 'next/image';
import Link from 'next/link';

import { motion } from "framer-motion"
import React from 'react'

import SlideLogo from '@/public/slideshow/logo.svg'
import SlideLogowhite from '@/public/slideshow/whitelogo.svg'

export default function SlideCard ({Profile, Name, Specialist, SubSpecialist }){
  return (
    <div>
        <motion.div 
        whileHover={{ scale: 1.02, y:-13}}
        className="flex h-[405px] w-[250px] mb-[20px] mt-[20px] relative text-[#232323] rounded-3xl justify-center border hover:shadow-black hover:border-none hover:shadow-2xl hover:bg-[#5647FF]  overflow-hidden group">               
            <motion.div className="absolute top-[15px] flex justify-center bg-transparent">
                <Image src={SlideLogo} alt="logo" width={136} height={32} className="absolute transition-opacity duration-200 ease-in-out group-hover:opacity-0"/>
                <Image src={SlideLogowhite} alt="logo" width={136} height={32} className=" opacity-0 transition-opacity duration-200 ease-in-out group-hover:opacity-100"/>
            </motion.div>
            
            <motion.div
                whileHover={{ scale: 1.05, y:10 }}
                className="w-full h-full"
            >
                <Image src={Profile} alt="nurse" className="bottom-[-20px] absolute h-[370px] w-full object-cover"/>
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 to-transparent mt-[300px]"></div>
            </motion.div>
            <div className="bottom-[25px] absolute flex flex-col justify-end">
                <div className="flex text-[16px] gap-[3px] text-white items-center"><h1 className="font-bold">{Name}</h1><h1 className="font-thin text-[12px]">(RN)</h1></div>
                <div className="flex gap-[3px] justify-center" >
                <div className="h-[22px] bg-white rounded-full flex items-center p-3 text-[10px] "><h1 className="font-semibold">{Specialist}</h1></div>
                <div className="h-[22px] bg-white rounded-full flex items-center p-3 text-[10px]"><h1 className="font-semibold">{SubSpecialist}</h1></div>
                </div>
            </div>
        </motion.div>
    </div>
  );
}

