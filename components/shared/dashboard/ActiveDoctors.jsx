import React from 'react'
import Image from 'next/image';
import Link from 'next/link';

import { motion } from "framer-motion"

import UpTrend from '@/public/dashboardIcons/trend-up.svg';
import FlashIcon from '@/public/dashboardIcons/flashicon.svg';
import Darrow from '@/public/dashboardIcons/Darrow.svg';
import Rarrow from '@/public/dashboardIcons/arrow-right.svg';
import Avatar from '@/public/dashboardIcons/avatar.png';


import { Switch, Button, Select, Input, Tooltip } from "rizzui";

export default function ActiveDoctors() {
  return (
    <>
        <motion.div 
            whileHover={{ scale: 1.02, y:-10 }}
            className="min-w-[340px] min-h-[260px] border hover:shadow-xl hover:bg-[#FAFAFA] rounded-2xl mb-[20px] flex flex-col  text-[#232323]">
            <div className="h-[55px] p-[12px] flex justify-between items-center border border-x-0 border-t-0">
                <div className="cursor-default"><h1 className="font-semibold">Doctors on sit today</h1></div>
                <div className="flex items-center cursor-pointer"><h1 className="text-sm font-semibold text-[#1B08FD]">See all</h1><Image alt="Diagonal Arrow" src={Darrow} height={20} width={20 }/></div>
            </div>
            <div className="flex flex-col m-auto items-center">
                {[...Array(3)].map((_, index) => (
                <div key={index} className="p-[6px]">
                    <div  className="flex items-center p-[12px] rounded-lg hover:bg-[#F5F5F5] justify-between">
                    <div className="mr-2 flex items-center">
                        <Image src={Avatar} alt="Avatar" width={40} height={40} className="mr-[12px]" />
                        <div>
                        <h1 className="text-[14px] font-semibold">Dr. Annabel Ugochi Emmanuel </h1>
                        <p className="text-[14px] text-[#878787] font-light">Surgeon</p>
                        </div>
                    </div>
                    <button className="ml-2 items-center">
                        <Image alt="Right Arrow" src={Rarrow} width={16} height={16} />
                    </button>
                    </div>
                </div>
                ))}
            </div>
        </motion.div>
    </>
  )
}
