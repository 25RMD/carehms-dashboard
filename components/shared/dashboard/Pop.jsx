import React, { useState } from 'react';

import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card";

import { Button } from "@/components/ui/button";


import FolderIcon from '@/public/dashboardIcons/folder.svg';
import CloseButton from '@/public/dashboardIcons/close.svg';

import Image from 'next/image';

import { motion, AnimatePresence } from "framer-motion"

export default function PopupCard ({ closePopup, isVisible }){
  return (
    <>
      <AnimatePresence>
        {isVisible && (
          <motion.div
            key="modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="fixed top-[100px] left-1/2 transform -translate-x-1/2 w-full flex justify-center items-center z-50">
              <div className="flex-col justify-center">
                <div className="flex justify-center mb-5 ">
                  <button onClick={closePopup}><Image src={CloseButton} alt="close" /></button>
                </div>
                <div className='bg-white border w-full max-w-full rounded-full shadow-xl font-medium text-black flex'>
                  <div className="flex py-[10px] px-[12px] gap-[10px] rounded-full text-sm">
                    <div className="flex py-[12px] px-[8px] gap-[8px] hover:bg-[#F5F5F5] rounded-md">
                      <Image src={FolderIcon} alt="icon" />
                      <h1>Edit Patient</h1>
                    </div>
                    <div className="flex py-[12px] px-[8px] gap-[8px] hover:bg-[#F5F5F5] rounded-md">
                      <Image src={FolderIcon} alt="icon" />
                      <h1>Edit Visit</h1>
                    </div>
                    <div className="flex py-[12px] px-[8px] gap-[8px] hover:bg-[#F5F5F5] rounded-md">
                      <Image src={FolderIcon} alt="icon" />
                      <h1>Re-admit</h1>
                    </div>
                    <div className="flex py-[12px] px-[8px] gap-[8px] hover:bg-[#F5F5F5] rounded-md">
                      <Image src={FolderIcon} alt="icon" />
                      <h1>Delete Record</h1>
                    </div>
                    <div className="flex py-[12px] px-[8px] gap-[8px] hover:bg-[#F5F5F5] rounded-md">
                      <Image src={FolderIcon} alt="icon" />
                      <h1>View Record</h1>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>  
    </>
    

  );
  };
