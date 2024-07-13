"use client"; // Ensures code runs in strict mode for better practices

import SearchBar from '../../../components/shared/searchBar'


import PatientCardLink from '@/components/shared/PatientsCardLink';
import React, { useState, useEffect} from 'react';
import { SearchIcon, UserRoundPlus } from 'lucide-react'; // Assuming direct import

import Link from 'next/link';
import Image from 'next/image';
import care from '../../../public/carelogo.svg'
import close from '../../../public/close.svg'
import back from '../../../public/back.svg'
import Header from '@/components/shared/header';

import Corporate from "../../../public/cardIcons/corporate.svg";
import Search from "../../../public/cardIcons/search.svg";

import WCorporate from "../../../public/cardIcons/white/wcorporate.svg";
import WSearch from "../../../public/cardIcons/white/wsearch.svg";

import { motion } from "framer-motion"

import { Modal } from "rizzui";
import { Input } from "rizzui";
import { Button } from "rizzui";
import { Checkbox } from "rizzui";
import { Avatar } from "rizzui";

import { ChevronRight } from 'lucide-react';

import { MyContext } from '../../../components/shared/searchBar';
import axios from 'axios';

const api = axios.create({
  baseURL: 'http://192.168.2.24:8080/health-service/a pi',
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
});

export default function PatientRegistration() {

  const [modalState, setModalState] = useState(false);

  const [mounted, setMounted] = useState(false);
  useEffect(() => {
      setMounted(true)
  }, [])

  const [data, setData] = useState([])
  const [records, setRecords] = useState([])

  useEffect(() => {
    api.get('/patient')
    .then(res => {
      console.log('API response:', res.data);
      setData(res.data);
    })
    
    .catch(err => console.log(err));
  }, [])
    
  const handleChange = (event) => {
    setRecords(data.data.filter(f => 
      f.firstName?.toLowerCase().includes(event.target.value.toLowerCase()) || // filter by first name
      f.lastName?.toLowerCase().includes(event.target.value.toLowerCase()) || // filter by last name
      f.id?.toString().includes(event.target.value) // filter by <id></id>
    ))
    console.log(records)
  }

  return mounted && 
    <div>  
      <div><Header/></div>
      <div className="flex flex-col items-center justify-center mt-[60px]">
        <div className="z-10 flex w-full justify-between mb-3rem mb-[1.875rem] font-[aeonik] text-[26px]">
          <div className='ml-[100px]'><a href='#'><Image src={back} alt='ds'/></a></div>
          <div className='flex flex-col items-center justify-center mr-[100px]'>
            <h1 className="text-1.5rem text-[#232323] font-black text-center">What are your options for the patient today?</h1>
            <p className="max-w-full tracking-wide font-normal text-sm text-center text-[#474747]">Tell us the category the patient falls into to continue registration</p>
          </div>
          <div></div>
        </div>
        <div className="flex gap-5">
          <div onClick={() => setModalState(true)}>
            <PatientCardLink icon={Search} AltIcon={WSearch} href='' title="Search for an existing Patient" description="Do a seamless health care service from our system and get a percent." />
          </div>
          <PatientCardLink icon={Corporate} AltIcon={WCorporate} href='/dashboard/options/new' title="Add New Patient" description="Grab the opportunity to use office HMO, NHIS, Youth service." />
        </div>
        <Modal
        rounded="lg"
        customSize="864px"
        isOpen={modalState}
        onClose={() => setModalState(false)}
        >
          <div className="max-w-[800px] min-w-[200px] flex flex-col justify-center items-center bg-white pt-[48px] pb-[48px] pl-[32px] pr-[32px] m-auto mb-[16px]">
            <div className='flex flex-col text-center w-[800px]'>
              <h1 className='text-[28px] font-[BricolageGrotesque] text-black font-bold'>Search Existing Patient</h1>
              <p className='text-[14px] font-[aeonik] font-extralight text-black'>Tell us the category the patient falls into to continue registration</p>
              <div>
                <motion.div className='w-full mt-[48px]'
                    initial={{ y: 30 }}
                    animate={{ y: 0 }}
                >
                    <Input 
                    variant="flat"
                    className='font-[aeonik]'
                    prefix={<SearchIcon className="w-4" />}
                    onChange={handleChange}
                    // suffix={<ArrowRightIcon className="w-4" />}
                    type="search" size="lg" rounded="lg" placeholder="Search by MR. NO, ID, Name" />
                    <motion.div
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.8 }}
                    >
                      <Button color="hms" rounded="lg" className='bg-[#4C3DFF] text-white w-full mt-[16px] font-[BricolageGrotesque] font-normal shadow shadow-md ' size="lg">
                          Search
                      </Button>
                    </motion.div>
                </motion.div>
              </div>
            </div>
          </div>
          <div className="mt-[16px] w-[864px] flex flex-col justify-center items-center bg-white p-[12px] m-auto rounded-3xl">
            {records.map((data) => (
              <div key={data.id}  className='h-[80px] hover:bg-[#F5F5F5] flex items-center p-[12px] w-full'>
                <div className='flex items-center'>
                  <Checkbox size="sm" rounded="lg" iconClassName='bg-[#4C3DFF] text-white font-black'/>
                  <h1 className='ml-[23px] font-bold font-[aeonik] text-[16px]'>{data.id}</h1>
                </div>
                <div className='ml-[23px] w-[48px] h-[48px] flex items-center'>
                  <Avatar
                    name="Jane Doe"
                    src="https://randomuser.me/api/portraits/women/40.jpg"
                  />
                </div>
                  <div className='w-full flex justify-between items-center'>
                    <div className='flex flex-col ml-[12px]'>
                      <h1 className='font-bold font-[aeonik] text-[16px]'>{data.firstName + " " + data.lastName}</h1>
                      <p className='font-[aeonik] text-[14px] text-gray-800'>{data.email}</p>
                    </div>
                    <div className=''>
                      <Button className='bg-transparent hover:bg-white'>
                      <ChevronRight className='text-black hover:text-black' />
                      </Button>
                    </div>
                  </div> 
              </div>
            ))}
          </div>
        </Modal>
      </div>
    </div>
}
