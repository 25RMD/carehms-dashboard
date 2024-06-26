import PieChart from "@/components/shared/appointments.jsx";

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


export default function PatientAppointments() {
  return (
    <div>
        <motion.div 
        whileHover={{ scale: 1.02, y:-10}}
        className="relative h-[520px] min-h-[full] p-[24px] w-[480px] border hover:shadow-xl rounded-xl mb-[20px] flex flex-col text-[#232323]">
        <div className="flex justify-between text-gray-800">
            <div className="flex flex-col">
            <h1 className="text-[14px] font-semibold">Patient Appointments</h1>
            <div className="flex items-center"> 
                <h1 className="text-[24px] font-bold">80,020</h1>
                <div className="ml-[6px] flex">
                <Image height={16} width={16} src={UpTrend} alt="Up trend" />
                <p className="ml-1 text-sm font-semibold text-[#069035]">+65% encountered</p>
                </div>
            </div>
            </div>
            <div>
            <div className=""><Select className="text-sm" placeholder="Monthly" /></div>
            </div>
        </div>
        <div className="my-auto ml-[-30px]">
            <PieChart />
        </div>
        </motion.div>
    </div>
  )
}
