"use client"


import { motion } from "framer-motion"
import Search from "../../public/cardIcons/search.svg";
import { SearchIcon, UserRoundPlus } from 'lucide-react'; // Assuming direct import
import { Input } from "rizzui";
import { Button } from "rizzui";
import { Checkbox } from "rizzui";
import { Avatar } from "rizzui";
import axios from 'axios';

import { ChevronRight } from 'lucide-react';

import React, {useEffect, useState, createContext} from 'react'


const searchBar = () => {

    const [data, setData] = useState([])
    const [records, setRecords] = useState([])

    useEffect(() => {
        axios.get("https://jsonplaceholder.typicode.com/users")
        .then(res => setData(res.data))
        .catch(err => console.log(err));
    }, [])
    
    const handleChange = (event) => {
        setRecords(data.filter(f => f.name.toLowerCase().includes(event.target.value.toLowerCase())))
        console.log(records)
    }
  return (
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
  )
}

export default searchBar


