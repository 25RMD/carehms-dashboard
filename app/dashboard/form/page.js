'use client';

import axios from "axios";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import { Input } from "rizzui";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Password } from "rizzui";
import toast, { Toaster } from 'react-hot-toast';
import { useForm } from 'react-hook-form';

const schema = yup
  .object()
  .shape({
    firstName: yup.string().required("First Name is required."),
    middleName: yup.string().required("Middle Name is required."),
    lastName: yup.string().required("Last Name is required."),
    gender: yup.string().required("Gender is required."),
    dateOfBirth: yup.string().required("Date of Birth is required."),
    bloodGroup: yup.string().required("Blood Group is required."),
    genotype: yup.string().required("Genotype is required."),
    mobileNumber: yup.string().required("Mobile Number is required."),
    additionalNumber: yup.string().required("Additional Number is required."),
    email: yup.string().required("Email is required."),
    maritalStatus: yup.string().required("Marital Status is required."),
    occupation: yup.string().required("Occupation is required."),
    language: yup.string().default("en"),
  })
  .required();

const api = axios.create({
  baseURL: 'http://192.168.2.24:8080/health-service/api',
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
});


function Page() {
  const submitHandler = async (data) => {
    try {
      const response = await api.post('/patient/add-patient', data);
      console.log(response.data);
    } catch (error) {
      console.error(error.message);
    }
  };

  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: yupResolver(schema),
  });

  return (
    <div className="container w-[500px]">
      <form onSubmit={handleSubmit(submitHandler)}>
        <div className="grid w-full items-center gap-1.5 mt-[32px]">
          <Label htmlFor="firstName">First Name</Label>
          <Input
            id="firstName"
            placeholder="Enter first name"
            variant="outline"
            size="lg"
            error={errors.firstName ? "This field is required." : null}
            {...register("firstName")}
          />
          <p className="error text-[13px] text-red">{errors.firstName?.message}</p>
        </div>
        <div className="grid w-full items-center gap-1.5 mt-[32px]">
          <Label htmlFor="middleName">Middle Name</Label>
          <Input
            id="middleName"
            placeholder="Enter middle name"
            variant="outline"
            size="lg"
            error={errors.middleName ? "This field is required." : null}
            {...register("middleName")}
          />
          <p className="error text-[13px] text-red">{errors.middleName?.message}</p>
        </div>
        <div className="grid w-full items-center gap-1.5 mt-[32px]">
          <Label htmlFor="lastName">Last Name</Label>
          <Input
            id="lastName"
            placeholder="Enter last name"
            variant="outline"
            size="lg"
            error={errors.lastName ? "This field is required." : null}
            {...register("lastName")}
          />
          <p className="error text-[13px] text-red">{errors.lastName?.message}</p>
        </div>
        <div className="grid w-full items-center gap-1.5 mt-[32px]">
          <Label htmlFor="gender">Gender</Label>
          <Input
            id="gender"
            placeholder="Enter gender"
            variant="outline"
            size="lg"
            error={errors.gender ? "This field is required." : null}
            {...register("gender")}
          />
          <p className="error text-[13px] text-red">{errors.gender?.message}</p>
        </div>
        <div className="grid w-full items-center gap-1.5 mt-[32px]">
          <Label htmlFor="dateOfBirth">Date of Birth</Label>
          <Input
            id="dateOfBirth"
            type="date"
            placeholder="DD-MM-YYYY"
            variant="outline"
            size="lg"
            {...register("dateOfBirth", {
              setValueAs: (val) => val.split('-').reverse().join('-')
            })}
            error={errors.dateOfBirth ? "This field is required." : null}
            {...register("dateOfBirth")}
          />
          <p className="error text-[13px] text-red">{errors.dateOfBirth?.message}</p>
        </div>
        <div className="grid w-full items-center gap-1.5 mt-[32px]">
          <Label htmlFor="bloodGroup">Blood Group</Label>
          <Input
            id="bloodGroup"
            placeholder="Enter blood group"
            variant="outline"
            size="lg"
            error={errors.bloodGroup ? "This field is required." : null}
            {...register("bloodGroup")}
          />
          <p className="error text-[13px] text-red">{errors.bloodGroup?.message}</p>
        </div>
        <div className="grid w-full items-center gap-1.5 mt-[32px]">
          <Label htmlFor="genotype">Genotype</Label>
          <Input
            id="genotype"
            placeholder="Enter genotype"
            variant="outline"
            size="lg"
            error={errors.genotype ? "This field is required." : null}
            {...register("genotype")}
          />
          <p className="error text-[13px] text-red">{errors.genotype?.message}</p>
        </div>
        <div className="grid w-full items-center gap-1.5 mt-[32px]">
          <Label htmlFor="mobileNumber">Mobile Number</Label>
          <Input
            id="mobileNumber"
            placeholder="Enter mobile number"
            variant="outline"
            size="lg"
            error={errors.mobileNumber ? "This field is required." : null}
            {...register("mobileNumber")}
          />
          <p className="error text-[13px] text-red">{errors.mobileNumber?.message}</p>
        </div>
        <div className="grid w-full items-center gap-1.5 mt-[32px]">
          <Label htmlFor="additionalNumber">Additional Number</Label>
          <Input
            id="additionalNumber"
            placeholder="Enter additional number"
            variant="outline"
            size="lg"
            error={errors.additionalNumber ? "This field is required." : null}
            {...register("additionalNumber")}
          />
          <p className="error text-[13px] text-red">{errors.additionalNumber?.message}</p>
        </div>
        <div className="grid w-full items-center gap-1.5 mt-[32px]">
          <Label htmlFor="email">Email Address</Label>
          <Input
            id="email"
            placeholder="Enter email"
            variant="outline"
            size="lg"
            error={errors.email ? "This field is required." : null}
            {...register("email")}
          />
          <p className="error text-[13px] text-red">{errors.email?.message}</p>
        </div>
        <div className="grid w-full items-center gap-1.5 mt-[32px]">
          <Label htmlFor="maritalStatus">Marital Status</Label>
          <Input
            id="maritalStatus"
            placeholder="Enter marital status"
            variant="outline"
            size="lg"
            error={errors.maritalStatus ? "This field is required." : null}
            {...register("maritalStatus")}
          />
          <p className="error text-[13px] text-red">{errors.maritalStatus?.message}</p>
        </div>
        <div className="grid w-full items-center gap-1.5 mt-[32px]">
          <Label htmlFor="occupation">Occupation</Label>
          <Input
            id="occupation"
            placeholder="Enter occupation"
            variant="outline"
            size="lg"
            error={errors.occupation ? "This field is required." : null}
            {...register("occupation")}
          />
          <p className="error text-[13px] text-red">{errors.occupation?.message}</p>
        </div>
        <div className="mt-[32px]">
          <Button type="submit" className="bg-[#261ED4]">Submit</Button>
        </div>
        <Toaster />
      </form>
    </div>
  );
}

export default Page;

