import React from 'react'

import Clock from '@/public/dashboardIcons/clock.svg';
import Star from '@/public/dashboardIcons/star.svg';
import Fadedclock from '@/public/dashboardIcons/fadedclock.svg';
import Cross from '@/public/dashboardIcons/plus.svg';

import Image from 'next/image';
import Link from 'next/link';
import { Switch, Button, Select, Input} from "rizzui";

import {
    Tooltip,
    TooltipContent,
    TooltipProvider,
    TooltipTrigger,
  } from "@/components/ui/tooltip"

import { motion } from "framer-motion"


function RecentRegistration() {
  return (
    <>
        <motion.div 
        whileHover={{ scale: 1.02, y:-10}}
        className="w-full min-h-[260px] border hover:shadow-xl hover:bg-[#FAFAFA] rounded-xl mb-[20px] flex flex-col p-[20px] text-[#232323]">
        <div id="top-half">
            <div className="font-semibold mb-[16px] flex items-center text-sm">
            <div className="shadow-lg mr-[2px]"><Image alt="time" src={Clock} height={13.3} width={13.3}/></div>
            <p>Patient Registered</p>
            <div className="flex ml-[4px]">
                <h1>-</h1>
                <h1 className="ml-[-3px]">-</h1>
            </div>
            <p className="ml-[4px]">33 mins ago</p>
            </div>
            <div className="mb-[10px] w-auto">
            <TooltipProvider>
                <Tooltip>
                    <TooltipTrigger>
                        <h1 className="text-[24px] font-semibold max-w-[334px]">Abraham, Gift Ebideseghabofa</h1>
                    </TooltipTrigger>
                    <TooltipContent className="bg-[#FFE247]">
                        <p className='font-bold'>MR068443</p>
                    </TooltipContent>
                </Tooltip>
            </TooltipProvider>
            {/* <Tooltip className="text-black bg-[#FFE247] font-semibold" rounded="lg" color="secondary" placement="top" content={"MR068443"} arrowClassName=" text-[] ">
                <h1 className="text-[24px] font-semibold max-w-[334px]">Abraham, Gift Ebideseghabofa</h1>
            </Tooltip> */}
            </div>
            <div>
            <div className=" h-[37px] text-sm">
                <table className="border-collapse w-[450px] h-[30px] border-spacing-30" >
                <tbody>
                    <tr className="text-sm text-left text-[#878787]">
                    <th className="font-normal">Country</th>
                    <th className="font-normal">State of Origin</th>
                    <th className="font-normal">Gender</th>
                    <th className="font-normal">Genotype</th>
                    <th className="font-normal">Blood Group</th>
                    </tr>
                </tbody>
                <tbody>
                    <tr>
                    <td className="font-semibold">Nigeria</td>
                    <td className="font-semibold">Lagos</td>
                    <td className="font-semibold">Female</td>
                    <td className="font-semibold">AA</td>
                    <td className="font-semibold">A+</td>
                    </tr>
                </tbody>
                </table>
            </div>
            </div>
        </div>
        <div className="flex items-center mt-[-25px] mb-[-25px]">
            <div className="border-b border-[#DCDCDC] w-full"></div>
            <div><Image alt="star" src={Star} width={94} height={94}/></div>
        </div>
        <div id="bottom-half" className="text-[#878787]">
            <div className="font-semibold mb-[16px] flex items-center text-sm">
            <div className="shadow-lg mr-[2px]"><Image alt="time" src={Fadedclock} height={13.3} width={13.3}/></div>
            <p>Patient Registered</p>
            <div className="flex ml-[4px]">
                <h1>-</h1>
                <h1 className="ml-[-3px]">-</h1>
            </div>
            <p className="ml-[4px]">43 mins ago</p>
            </div>
            <div className="mb-[10px]">
                <TooltipProvider>
                    <Tooltip>
                        <TooltipTrigger>
                            <h1 className="text-[24px] font-semibold max-w-[334px]">Adomako, Manuel Agyapong</h1>
                        </TooltipTrigger>
                        <TooltipContent className="bg-[#FFE247]">
                            <p className='font-bold'>MR068443</p>
                        </TooltipContent>
                    </Tooltip>
                </TooltipProvider>
            </div>
            <div>
            <div className=" h-[37px] text-sm">
                <table className="border-collapse w-[450px] h-[30px] border-spacing-30" >
                <tbody>
                    <tr className="text-sm text-left text-[#878787]">
                    <th className="font-normal">Country</th>
                    <th className="font-normal">State of Origin</th>
                    <th className="font-normal">Gender</th>
                    <th className="font-normal">Genotype</th>
                    <th className="font-normal">Blood Group</th>
                    </tr>
                </tbody>
                <tbody>
                    <tr>
                    <td className="font-semibold">Nigeria</td>
                    <td className="font-semibold">Lagos</td>
                    <td className="font-semibold">Female</td>
                    <td className="font-semibold">AA</td>
                    <td className="font-semibold">A+</td>
                    </tr>
                </tbody>
                </table>
            </div>
            </div>
        </div>
        </motion.div>
    </>
  )
}

export default RecentRegistration