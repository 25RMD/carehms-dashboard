import Visits from '@/components/shared/visits'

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


export default function PatientVisits() {
  return (
    <div>
        <motion.div 
        whileHover={{ scale: 1.02, y:-10}}
        className="min-h-[full] h-[520px] w-[480px] p-[24px] border hover:shadow-xl rounded-xl mb-[20px] flex flex-col text-[#232323]">
        <div className="flex justify-between text-gray-800">
            <div className="flex flex-col">
            <h1 className="text-[14px] font-semibold">Patients Visits by Departments</h1>
            <div className="flex items-center"> 
                <h1 className="text-[24px] font-bold">930</h1>
                <div className="ml-[6px] flex">
                <Image height={16} width={16} src={UpTrend} alt="Up trend" />
                <p className="ml-1 text-sm font-semibold text-[#069035]">+65% encountered</p>
                </div>
            </div>
            </div>
            <div>
            <div className=""><Select className="text-sm" placeholder="Today" /></div>
            </div>
        </div>
        <div className="flex my-auto">
            <Visits />
        </div>
        </motion.div>
    </div>
  )
}
