'use client';

import { Input } from "rizzui";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import Image from 'next/image';
import womanImage from "../public/woman1.jpg";
import logo from "../public/logo.svg";
import { Password } from "rizzui";
import * as yup from 'yup';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';

import toast, { Toaster } from 'react-hot-toast';

import axios from 'axios';

import { useRouter } from 'next/navigation'


const schema = yup
  .object()
  .shape({
    userId: yup.string().required("Email is required."),
    password: yup.string().required("Password is required."),
    language: yup.string().default("en"),
  })
  .required();

export default function Home() {
  const router = useRouter();

  const submitHandler = async(d) => {

    try {
      const response = await axios.post('http://192.168.2.124:8082/api/Account/Login', d)

      console.log(response.data);
      const data = await response.data;
      
      if (data.isSuccess === true) {
        router.push('/dashboard');
        toast.success(`${data.message} You were logged in.`, {
          style: {
            borderRadius: '10px',
            background: '#333',
            color: '#fff',
          },
          });
        localStorage.setItem("token", data.jwtToken);
        console.log(localStorage.getItem("token"));
      } else {
        console.log(data);
        toast.error(`${data.message}, You were not logged in.`, {
          style: {
            borderRadius: '10px',
            background: '#333',
            color: '#fff',
          },
          }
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
  
  return (
    <>
      <main className="container overflow-hidden h-screen bg-white">
        <div className="flex gap-16 lg:flex-row justify-center items-center sm:flex-col">
          <div className="flex-1 flex-col ">
            <div className="flex">
              <Image src={logo} alt="Healthifield Logo"/>
            </div>
            <div className="mt-[71px] flex flex-col">
              <h3 className="mb-[8px] font-bold text-[28px]">Log into your account</h3>
              <p className="mb-[8px] text-[16px] font-light">Let's get you started to join other staffs.</p>
              <div>
                <form onSubmit={handleSubmit((d) => submitHandler(d))}>
                  <div className="grid w-full items-center gap-1.5 mt-[32px]">
                    <Label htmlFor="email">What's your email address</Label>
                    <Input id="userId" placeholder="Enter your name" variant="outline" size ="lg" error={isValid ? "This field is required." : null} {...register('userId')}/>
                    {/* <Input type="name" id="userId" placeholder="Email" {...register('userId')}/> */}
                    <p className="error text-[13px] text-red">{errors.userId?.message}</p>
                  </div>  
                  <div className="grid w-full items-center gap-1.5 mt-[20px]">
                    <Password label="Password" placeholder="Enter your password" variant="outline" size ="lg" error={isValid ? "This field is required." : null} {...register('password')}/>
                    {/* <p className="error text-[] text-red-700">{errors.password?.message}</p>                     */}
                  </div>
                  <div className="mt-[32px]">
                    <Button>Login</Button>
                  </div>

                  <Toaster />
                </form> 
                <div className="mt-[32px] flex">
                  <p className="underline text-sm"><a href="#">Forgot your password?</a></p>
                  <p className="text-[#075D24] text-sm ml-1">Request a new one</p>
                </div>
              </div>
            </div>
          </div>
          <div id="right-section" className=" border-red-800 border-solid h-full">
            <Image className="object-cover max-w-[700px] max-h-[43rem]"
              src={womanImage}
              alt="hospital woman"
            />
          </div>
        </div>
      </main>
    </>
  );
}
