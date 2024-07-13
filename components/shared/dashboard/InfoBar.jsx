import React from 'react'
import { Switch, Button, Select, Input, Tooltip } from "rizzui";
import Arrowdown from '@/public/dashboardIcons/arrow-down.svg';
import Avatar from '@/public/dashboardIcons/avatar.png';
import { SunIcon, MoonIcon } from "@heroicons/react/24/outline";
import Image from 'next/image';
import Link from 'next/link';
import Notification from '@/public/dashboardIcons/notification.svg';






export default function InfoBar ({Name, Email}){
  return (
    <>
        <div id="notifications" className="mr-4">
            <Image src={Notification} height={40} width={40} alt="Notification" />
        </div>
        <div id="darkmode" className="mr-4">
            <Switch
             
            offIcon={<SunIcon className="h-3.5 w-3.5" />}
            onIcon={<MoonIcon className="h-3 w-3" />}
            variant="outline"
            />
        </div>  
        <div id="profile" className="flex items-center">
            <div className="mr-2">
              <Image src={Avatar} alt="Avatar" width={40} height={40} />
            </div>
            <div>
              <h1 className="text-[14px] font-semibold ">{Name}</h1>
              <p className="text-[14px] text-[#878787] font-light">{Email}</p>
            </div>
            <div id="dropdown" className="ml-2">
              <Image src={Arrowdown} height={0.69} width={0.69} alt="Arrow down" />
            </div>
        </div>
    </>
  )
}
