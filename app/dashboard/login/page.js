"use client"

import Image from "next/image";
import logoPath from "../../../public/hmslogo.svg";
import dockerImg from "../../../public/container.svg";
import ronaldo from "../../../public/players/ronaldo.png"
import neymar from "../../../public/players/neymar.png"
import messi from "../../../public/players/messi.png"
import table from "../../../public/table.svg";
import { Input } from "rizzui";
import { Label } from "@/components/ui/label";
import { Password } from "rizzui";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import React, { useState, useEffect } from "react"; 
import { PhoneNumberUtil } from 'google-libphonenumber';
import PhoneInput from 'react-phone-input-2';
import 'react-phone-input-2/lib/style.css';
import * as yup from 'yup';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import toast, { Toaster } from 'react-hot-toast';
import axios from 'axios';
import { useRouter } from 'next/navigation'
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { useRef } from "react";
import { SearchIcon, UserRoundPlus } from 'lucide-react'; // Assuming direct import



const schema = yup
  .object()
  .shape({
    userId: yup.string().required("Username is required."),
    password: yup.string().required("Password is required."),
    language: yup.string().default("en"),
  })
  .required();


const phoneUtil = PhoneNumberUtil.getInstance();

const isPhoneValid = (phone) => {
  try {
    return phoneUtil.isValidNumber(phoneUtil.parseAndKeepRawInput(phone));
  } catch (error) {
    return false;
  }
};

function page() {
  const router = useRouter();
  const [phone, setPhone] = useState('');
  const [validator, setValidator] = useState([]);
  

  const submitHandler = async(d) => {

    try {
      const response = await axios.post('http://192.168.2.124:8082/api/Account/Login', d)
      console.log(response.data)    
      const data = await response.data;
      
      if (data.isSuccess === true) {
        // router.push('/dashboard');
        toast.success(`${data.message} You were logged in.`);
        localStorage.setItem("token", data.jwtToken);
        console.log(localStorage.getItem("token"));
      } else {
        console.log(data);
        toast.error(`${data.message}, You were not logged in.`
        );
      }

    } catch (error) {
      console.error(error.message);
    }
  }

  const { register, handleSubmit, formState:{ errors } } = useForm({
    resolver: yupResolver(schema),
  });

  const isValid = errors.userId && errors.password; 

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleSubmit(submitHandler)();
    }
  };


  const loadPhone = () => {
    setValidator(true);
  }
  const loadEmail = () => {
    setValidator(false);
  }

  
  const ref = useRef(null); 
  const { scrollYProgress } = useScroll({
    target: ref,
    
  });
  
  const scaleX = useSpring(scrollYProgress)
  const range = [0, 1];
  const motionValue = useTransform(scrollYProgress, range, [500, -500]);
  const motionValueRe = useTransform(scrollYProgress, range, [-500, 500]);
  const motionValueCa= useTransform(scrollYProgress, range, [800, 0]);
  const motionValueTe= useTransform(scrollYProgress, range, [800, 0]);


  return (
    <>
      <div ref={ref}>
        <motion.div
          className="progress-bar"
          style={{ scaleX }}
        />
        <main className="container flex flex-col h-screen justify-center font-[aeonik] tracking-wide">
          <header className="header">
            <div className="mt-[4.25rem]  flex justify-center">
              <Image src={logoPath} alt="logo" />
            </div>
            <div className="mt-[3.25rem] pb-[2.9375rem]">
              <h1 className="text-2xl font-semibold leading-[2.275rem] font-[prompt] text-[#05050F]">
                Please to welcome you.
              </h1>
              <p className="text-[0.875rem] leading-[1.225rem]">
                This account page is meant for administrators and staffs only.
              </p>
            </div>
          </header>
          <div className="w-[35.9375rem] flex flex-col justify-center ml-auto mr-auto">
            <form onSubmit={handleSubmit(submitHandler)} onKeyPress={handleKeyPress}>
              {validator === true ? (
                <div className="flex flex-col w-full gap-1.5 mt-[32px]">
                  <div className="flex justify-between font-extrabold">
                    <Label htmlFor="phone">What's your phone number</Label>
                    <p className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                      <button type="button" onClick={loadEmail} className="text-[#4C3DFF] text-sm hover:text-[#261ED4]">
                        Use username
                      </button>
                    </p>
                  </div>
                  <PhoneInput 
                    country={'ng'}
                    value={phone}
                    onChange={(phone) => setPhone(phone)}
                    
                    inputStyle={{
                      width: '100%',
                      height: '48px',
                      fontSize: '16px',
                      padding: '8px',
                      paddingLeft:'70px',
                      borderRadius: '5px',
                      border: '1px solid #ccc',
                    }}
                    buttonStyle={{
                      background: 'white',
                      border: '1px solid #ccc',
                      borderRadius: '5px',
                      padding: '5px 10px',
                      cursor: 'pointer',
                    }}
                    countrySelectStyle={{
                      padding: '8px',
                      borderRadius: '5px',
                      border: '1px solid #ccc',
                    }}
                  />
                </div>
              ) : (
                <div className="grid w-full items-center gap-1.5 mt-[32px]">
                  <div className="flex justify-between">
                    <Label htmlFor="email">What's your username </Label>
                    <p className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                      <button type="button" onClick={loadPhone} className="text-[#4C3DFF] text-sm hover:text-[#261ED4]">
                        Use Phone Number
                      </button>
                    </p>
                  </div>
                  <Input id="userId" rounded="lg" placeholder="Enter your username" variant="outline" size ="lg" error={isValid ? "This field is required." : null} {...register('userId')}/>
                  <p className="error text-[13px] text-red">{errors.userId?.message}</p>
                </div>
              )}

              <div className="grid w-full items-center gap-1.5 mt-[20px] font-light">
                <Password
                  label="Provide your password"
                  placeholder="*******"
                  size="lg"
                  variant="outline"
                  rounded="lg"
                  error={isValid ? "This field is required." : null} {...register('password')}
                />
                {/* <p className="error text-[] text-red-700">{errors.password?.message}</p>                     */}
              </div>
              <div className="mt-[32px]">
                <Button variant="health" size="health">
                  Login
                </Button>
              </div>
              <div className="mt-[1.5rem] flex justify-between">
                <div>
                  <div className="flex items-center space-x-2">
                    <Label htmlFor="remember-details">Remember my details</Label>
                    <Switch id="remember-details" />
                  </div>
                </div>
                <div className="flex">
                  <a
                    href="#"
                    className="m-0 p-0 text-sm underline text-[#4C3DFF] hover:text-[#261ED4]"
                  >
                    Forgot your password?
                  </a>
                  <p className="ml-1 text-sm"> Request new</p>
                </div>
              </div>
              <Toaster />
            </form>
          </div>
          {validator === true ? (
            <div className="flex justify-center">
              <motion.div
                initial={{ y: 100 }} // Initial animation properties
                animate={{ y: 0 }}    // Animation properties to animate to
                transition={{ duration: 3 }}         // Transition duration
              >
                <Image className="w-[68.8125rem] h-[8.1181rem]" src={table} alt="table" />
              </motion.div>
            </div>
          ) : (
            <div className="flex justify-center">
              <motion.div
                initial={{ y: 100 }} // Initial animation properties
                animate={{ y: 0 }}    // Animation properties to animate to
                transition={{ duration: 3 }}         // Transition duration
              >
                <Image className="w-[68.8125rem] h-[8.1181rem]" src={dockerImg} alt="docker" />
              </motion.div>
            </div>
          )}
        </main>
        <section className="min-h-screen bg-black w-full flex items-center justify-center">
          <div ref={ref}>
            <motion.div
              whileHover={{ scale: 1.2 }}
              style={{ x: motionValue }}
              whileTap={{ scale: 0.8 }}
              
            >
              <div className="flex w-[70px] h-[70px] bg-white">
              </div>
            </motion.div> 
          </div>
          <div ref={ref}>
            <motion.div
              whileHover={{ scale: 1.2 }}
              whileTap={{ scale: 0.8 }}
              style={{ x: motionValueRe }}
            >
              <div className="flex w-[70px] h-[70px] bg-white">
              </div>
            </motion.div>
          </div>
        </section>
        <section ref={ref} className="min-h-screen bg-black w-full flex items-center justify-center flex flex-col">
          <motion.div
            style={{ x: motionValueTe }}
          >
            <h1 className="text-[50px] text-white font-bold">CHOOSE YOUR CHARACTER</h1>
          </motion.div>
          <div id="slide" className="flex">
            <motion.div className="bg-zinc-950 rounded-lg border border-zinc-500 w-[250px] h-[400px] m-7 hover:bg-white transition-colors duration-800 hover:border-white hover:shadow hover:shadow-white hover:shadow-xl"
              whileHover={{ 
                scale: 1.1,
                transition: { duration: 1, ease: "linear" } 
              }}
            >
              <motion.div
                whileHover={{ scale: 0.8 }}
                style={{ y: motionValueCa }}
                whileTap={{ scale: 1.2 }}
                transition={{ ease: "easeOut"}}
                >
                <Image src={ronaldo} alt="ronaldo"/>
              </motion.div>
            </motion.div>
            <motion.div className="bg-zinc-950 rounded-lg border border-zinc-500 w-[250px] h-[400px] m-7 hover:bg-white transition-colors duration-800 hover:border-white hover:shadow hover:shadow-white hover:shadow-xl"
              whileHover={{ 
                scale: 1.1,
                transition: { duration: 1, ease: "linear" } 
              }}
            >
              <motion.div
                  whileHover={{ scale: 0.8 }}
                  style={{ y: motionValueCa }}
                  whileTap={{ scale: 1.2 }}
                  >
                <Image src={neymar} alt="neymar"/>
              </motion.div>
            </motion.div>
            <motion.div className="bg-zinc-950 rounded-lg border border-zinc-500 w-[250px] h-[400px] m-7 hover:bg-white transition-colors duration-800 hover:border-white hover:shadow hover:shadow-white hover:shadow-xl"
              whileHover={{ 
                scale: 1.1,
                transition: { duration: 1, ease: "linear" } 
              }}
            >
            <motion.div
                whileHover={{ scale: 0.8 }}
                style={{ y: motionValueCa }}
                whileTap={{ scale: 1.2 }}
                >
              <Image src={messi} alt="messi"/>
            </motion.div>
            </motion.div>
          </div>
        </section>
      </div>
    </>
  );
}

export default page;
