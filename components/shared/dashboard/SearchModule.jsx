import React from 'react'
import { Switch, Button, Select, Input, Tooltip } from "rizzui";
import CloseButton from '@/public/dashboardIcons/close.svg';

import { useState, useEffect } from "react";
import Image from 'next/image';




function SearchModule() {
    const [isVisible, setVisible] = useState(true);

    const closePopup = () =>{
    setVisible(!isVisible)
    }

    return (
        <>
            {isVisible && (
                <div className="flex my-[48px] items-center justify-between">
                    <div className='w-full flex'>
                        <div className="w-full">
                            <Input rounded="pill" size="lg" placeholder="Search by modules and add to sidebar" className="mr-4 font-light" />
                        </div>
                        <div className="flex items-center">
                            <Button rounded="pill" size="lg" className="mr-4 w-[250px] font-medium bg-[#5647FF] hover:bg-black shadow-lg">Search module</Button>
                            <a onClick={closePopup}>
                                <Image src={CloseButton} height={60} width={60} alt="Close" className="cursor-pointer" />
                            </a>
                        </div>
                    </div>
                </div>
            )}
        </>
    )
}

export default SearchModule