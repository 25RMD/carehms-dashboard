import React from 'react'
import Image from 'next/image';
import Link from 'next/link';

import { motion } from "framer-motion"

import UpTrend from '@/public/dashboardIcons/trend-up.svg';
import FlashIcon from '@/public/dashboardIcons/flashicon.svg';

import { Switch, Button, Select, Input, Tooltip } from "rizzui";



export default function DataCardSm({Title, Data}) {
  return (
    <>
        <motion.div
            whileHover={{ 
                scale: 1.02,
                y:-10
                }}
            className="max-w-[275px] min-w-[225px] gap-[30px] min-h-[140px] border hover:shadow-xl rounded-xl p-[16px] mb-[24px] flex flex-col justify-between hover:bg-[#FAFAFA] text-[#232323]">
            <div className="flex justify-between items-center">
                <motion.div whileHover={{ rotate: 360 }}><Image src={FlashIcon} width={22} height={22} alt="Flash icon" /></motion.div>
                <div className=""><Select className="text-sm" placeholder="Monthly" /></div>
            </div>
            <div className="mt-[8.5px]">
                <h1 className="text-[14px] font-semibold">Total Patients Registered</h1>
                <h1 className="text-[24px] mt-[12px] mb-[2px] font-bold">80,020</h1>
                <div className="flex items-center">
                    <Image height={16} width={16} src={UpTrend} alt="Up trend" />
                    <p className="ml-1 text-sm font-semibold text-[#069035]">+65% encountered</p>
                </div>
            </div>
        </motion.div>
    </>
  )
}

