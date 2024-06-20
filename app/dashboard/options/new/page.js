"use client"; // Ensures code runs in strict mode for better practices

import PatientCardLink from "@/components/shared/PatientsCardLink";
import React, { useState } from "react";
import { SearchIcon, UserRoundPlus } from "lucide-react"; // Assuming direct import
import { Button } from "@/components/ui/button";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Link from "next/link";
import Image from "next/image";
import care from "@/public/carelogo.svg";
import close from "@/public/close.svg";
import back from "@/public/back.svg";
import Header from "@/components/shared/header";

import Corporate from "@/public/cardIcons/corporate.svg";
import Emergency from "@/public/cardIcons/Emergency.svg";
import Family from "@/public/cardIcons/family.svg";
import Legal from "@/public/cardIcons/Legal.svg";
import Private from "@/public/cardIcons/Private.svg";

import WCorporate from "@/public/cardIcons/white/wcorporate.svg";
import WEmergency from "@/public/cardIcons/white/wEmergency.svg";
import WFamily from "@/public/cardIcons/white/wfamily.svg";
import WLegal from "@/public/cardIcons/white/wLegal.svg";
import WPrivate from "@/public/cardIcons/white/wPrivate.svg";



export default function PatientRegistration() {
    const [isAddPatientModalOpen, setIsAddPatientModalOpen] = useState(false);

    const handleAddPatientClick = () => {
        setIsAddPatientModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsAddPatientModalOpen(false);
    };

    const [isHovered, setIsHovered] = useState(false);
    return (
        <div>
            <div className="">
                {" "}
                <Header />{" "}
            </div>
            <div className="">
                <div className="flex flex-col items-center justify-center mt-[60px]">
                    <div className=" flex w-full justify-between mb-3rem font-[aeonik] text-[26px]">
                        <div className="ml-[100px]">
                            <Link href="/dashboard/options">
                                <Image src={back} alt="ds" />
                            </Link>
                        </div>
                        <div className="flex flex-col items-center justify-center mr-[100px] mb-[40px]">
                            <h1 className="text-1.5rem text-[#232323] font-black text-center">
                                What are your options for the patient today?
                            </h1>
                            <p className="max-w-full tracking-wide font-normal text-sm text-center text-[#474747]">
                                Tell us the category the patient falls into to continue
                                registration
                            </p>
                        </div>
                        <div></div>
                    </div>
                    <Dialog>
                        <div 
                        className="grid grid-cols-3 gap-5"
                        onMouseEnter={() => setIsHovered(true)}
                        onMouseLeave={() => setIsHovered(false)}
                        >
                            <PatientCardLink
                                icon={Corporate}
                                AltIcon={WCorporate}
                                href="/dashboard/login"
                                title="Corporate"
                                description="Grab the opportunity to use office HMO, NHIS, Youth service"
                            />
                            <PatientCardLink
                                icon={Family}
                                AltIcon={WFamily}
                                href="/dashboard/login"
                                title="Family"
                                description="Get the family account details to use the service with less offer"
                            />
                            <PatientCardLink
                                icon={Private}
                                AltIcon={WPrivate}
                                href="/dashboard/login"
                                title="Private"
                                description="Do a seamless health care service from our system and get a percent."
                            />
                        </div>
                        <div className="flex mt-[20px] mb-[20px] gap-5">
                            <PatientCardLink
                                icon={Emergency}
                                AltIcon={WEmergency}
                                href="/dashboard/login"
                                title="Emergency Patient"
                                description="A patient who has been rescued by good individuals(s) on a bad condition due to accident unable to recognize anyone."
                            />
                            <DialogTrigger asChild>
                                <PatientCardLink
                                    icon={Legal}
                                    AltIcon={WLegal}
                                    href="/dashboard/login"
                                    title="Medical Legal Case"
                                    description="This could be a situation where the patient has been robbed, killed, shot etc and need urgent attendance."
                                />
                            </DialogTrigger>
                        </div>
                    </Dialog>
                </div>
            </div>
        </div>
    );
}
