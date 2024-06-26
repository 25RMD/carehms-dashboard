'use client'

import { Switch, Button, Select, Input, Tooltip } from "rizzui";
import Image from "next/image";

import Logo from '../../public/dashboardIcons/logo.png';
import Sidebarleft from '../../public/dashboardIcons/sidebar-left.svg';
import Notification from '../../public/dashboardIcons/notification.svg';
import Avatar from '../../public/dashboardIcons/avatar.png';
import Arrowdown from '../../public/dashboardIcons/arrow-down.svg';
import FlashIcon from '../../public/dashboardIcons/flashicon.svg';
import CloseButton from '../../public/dashboardIcons/close.svg';
import UpTrend from '../../public/dashboardIcons/trend-up.svg';
import Darrow from '../../public/dashboardIcons/Darrow.svg';
import Rarrow from '../../public/dashboardIcons/arrow-right.svg';
import Clock from '../../public/dashboardIcons/clock.svg';
import Star from '../../public/dashboardIcons/star.svg';
import Fadedclock from '../../public/dashboardIcons/fadedclock.svg';
import Cross from '../../public/dashboardIcons/plus.svg';

import PieChart from '../../components/shared/appointments'
import Visits from '../../components/shared/visits'


import { DropdownMenuCheckboxItemProps } from "@radix-ui/react-dropdown-menu"
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
} from "@/components/ui/dropdown-menu"


import AppointmentDashboard from '../../components/shared/dashboard-chart';

import {
  MagnifyingGlassIcon,
  ArrowRightIcon,
  CurrencyDollarIcon,
} from "@heroicons/react/24/outline";

import { Payment, columns } from "./columns"
import { DataTable } from "@/components/ui/data-table"

import { motion } from "framer-motion"

import { SunIcon, MoonIcon } from "@heroicons/react/24/outline";
import SimpleBar from "simplebar-react";
import { Plus } from "lucide-react";
import { useState, useEffect } from "react";

import Woman1 from '@/public/nurses/Woman1.png'
import Woman2 from '@/public/nurses/Woman2.png'
import Woman3 from '@/public/nurses/Woman3.png'
import Man1 from '@/public/nurses/man1.png'

import SlideLogo from '@/public/slideshow/logo.svg'
import SlideLogowhite from '@/public/slideshow/whitelogo.svg'

import Slide from '@/components/shared/SlideCard.jsx'
import HeaderLabel from '@/components/shared/dashboard/HeaderLabel.jsx'
import InfoBar from '@/components/shared/dashboard/InfoBar.jsx'
import DataCardSm from '@/components/shared/dashboard/DataCardSm.jsx'
import ActiveDoctors from '@/components/shared/dashboard/ActiveDoctors.jsx'
import RecentRegistration from '@/components/shared/dashboard/RecentRegistration.jsx'
import PatientAppointments from '@/components/shared/dashboard/Patient-Appointments.jsx'
import PatientVisits from '@/components/shared/dashboard/Patient-Visits.jsx'
import SideBar from '@/components/shared/dashboard/sidebar.jsx'


import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"

import {
  ColumnDef,
  ColumnFiltersState,
  SortingState,
  VisibilityState,
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
} from "@tanstack/react-table"


const Dashboard = () => {
  const [position, setPosition] = useState("bottom");
  const [data, setData] = useState([]);

  useEffect(() => {
    const getTableData = async() => {
      // Fetch data from your API here.
      return [
        {
          MR: "728ed52f",
          patientInfo: "pending",
          visitingID: "pending",
          gender: "pending",
          email: "m@example.com",
          ConsultingDept: "pending",
          datedCreated: "pending",
          action: "pending",
        },
        {
          MR: "728ed52f",
          patientInfo: "pending",
          visitingID: "pending",
          gender: "pending",
          email: "m@example.com",
          ConsultingDept: "pending",
          datedCreated: "pending",
          action: "pending",
        },
        {
          MR: "728ed52f",
          patientInfo: "pending",
          visitingID: "pending",
          gender: "pending",
          email: "m@example.com",
          ConsultingDept: "pending",
          datedCreated: "pending",
          action: "pending",
        },
        {
          MR: "728ed52f",
          patientInfo: "pending",
          visitingID: "pending",
          gender: "pending",
          email: "m@example.com",
          ConsultingDept: "pending",
          datedCreated: "pending",
          action: "pending",
        },
        {
          MR: "728ed52f",
          patientInfo: "pending",
          visitingID: "pending",
          gender: "pending",
          email: "m@example.com",
          ConsultingDept: "pending",
          datedCreated: "pending",
          action: "pending",
        },
        {
          MR: "728ed52f",
          patientInfo: "pending",
          visitingID: "pending",
          gender: "pending",
          email: "m@example.com",
          ConsultingDept: "pending",
          datedCreated: "pending",
          action: "pending",
        },
        {
          MR: "728ed52f",
          patientInfo: "pending",
          visitingID: "pending",
          gender: "pending",
          email: "m@example.com",
          ConsultingDept: "pending",
          datedCreated: "pending",
          action: "pending",
        },
        // ...
      ];
    }      

    const fetchData = async () => {
      const data = await getTableData()
      setData(data);
    }

    fetchData();
  }, [])

  return (
    <>
      <div className="flex font-[Aeonik]">
          <SideBar />
        <div className=" flex flex-col w-full max-w-[1048px] ml-[300px]">
          <div className="sticky top-0 z-50">
            <div className="flex h-[104px] items-center p-4 justify-end relative bg-white mr-0">
              <div className=""></div>
              <InfoBar Name="Erewharighe, Sarah Ebierelayefa" Email="sarah.ebiere@gmail.com" />
            </div>
          </div>
          <main className="ml-[35px] mr-[25px] flex-grow  lg:max-w-[1020px]">
            <HeaderLabel Name="Erewharighe, Sarah Ebierelayefa" bgColor="#5647FF" Description="You are logged in as a Service Administrator to oversee the registration of Out-Patients. We wish you all the best today." />

            <div className="flex my-[48px] items-center justify-between">
              <div className="w-full"><Input rounded="pill" size="lg"
               placeholder="Search by modules and add to sidebar" className="mr-4 font-light" /></div>
              <div className="flex items-center">
                <Button rounded="pill" size="lg" className="mr-4 w-[250px] font-medium bg-[#5647FF] hover:bg-black shadow-lg">Search Module</Button>
                <Image src={CloseButton} height={40} width={40} alt="Close" className="cursor-pointer" />
              </div>
            </div>

            <section className="flex flex-wrap justify-between">
              <DataCardSm Title="Total Patients Registered" Data="80,020" />
              <DataCardSm Title="Total Patients Registered" Data="80,020" />
              <DataCardSm Title="Total Patients Registered" Data="80,020" />
              <DataCardSm Title="Total Patients Registered" Data="80,020" />
            </section>
            <section className="flex gap-[24px]">
              <ActiveDoctors />
              <RecentRegistration />
            </section>
            <section className="flex">
              <motion.div 
              whileHover={{ scale: 1.02, y:-10}}
              className="w-full min-h-[481px] hover:shadow-xl rounded-xl mb-[20px] flex flex-col text-[#232323]">
                <div className="flex min-w-full h-full flex-col items-center justify-center">
                    <AppointmentDashboard />
                </div>
              </motion.div  >
            </section>
            <section>
              <motion.div 
                whileHover={{ scale: 1.02, y:-10}}
                className="w-full relative min-h-[661px] hover:shadow-xl rounded-xl mb-[20px] flex flex-col text-[#232323] border">
                <div className="flex items-center p-[20px] justify-between min-h-[77px] border-b border-l-0 border-r-0 border-t-0">
                  <h1 className="text-[20px] font-semibold">Patients Records Today</h1>
                  <div className="flex">
                    <Button variant="outline" className="bg-white border w-[140px] h-[37px] text-[14px] text-[#011307] items-center">
                      Last 12 Days
                      <Image src={Cross} className="ml-[13px]" width={14} height={14} alt="cross"/>
                    </Button>
                  </div>
                </div>
                <div className="flex items-center p-[20px] justify-between min-h-[77px] border-b border-l-0 border-r-0 border-t-0">
                  <Input
                    className="w-[280px]"
                    prefix={<MagnifyingGlassIcon className="ml-[17px] mr-[17px] w-4" />}
                    placeholder="Search everything today"
                  />
                  <div className="flex gap-[12px]">
                    <div className="flex">
                      <Button variant="outline" className="bg-white border w-[169px] h-[37px] text-[14px] text-[#011307] items-center">
                      Select Patient By
                        <Image src={Cross} className="ml-[13px]" width={14} height={14} alt="cross"/>
                      </Button>
                    </div>
                    <div className="flex">
                      <Button variant="outline" className="bg-white border w-[103px] h-[37px] text-[14px] text-[#011307] items-center">
                        Export
                        <Image src={Cross} className="ml-[13px]" width={14} height={14} alt="cross"/>
                      </Button>
                    </div>
                    <Button rounded="lg" variant="outline" className="bg-[#4C3DFF] w-[118px] h-[37px] text-[14px] text-white items-center">
                      New Patient
                    </Button>
                  </div>
                </div>
                <DataTable columns={columns} data={data} className="border-l-0 border-r-0" />
                <div className="flex w-full absolute bottom-0 p-[20px] justify-between">
                  <div className="flex">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="outline" className="font-semibold" rounded="pill">25 Per  Page</Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent className="w-56">
                        <DropdownMenuLabel>Columns per page</DropdownMenuLabel>
                        <DropdownMenuSeparator />
                        <DropdownMenuRadioGroup value={position} onValueChange={setPosition}>
                          <DropdownMenuRadioItem value="top">30 Per Page</DropdownMenuRadioItem>
                          <DropdownMenuRadioItem value="bottom">60 Per Page</DropdownMenuRadioItem>
                          <DropdownMenuRadioItem value="right">90 Per Page</DropdownMenuRadioItem>
                        </DropdownMenuRadioGroup>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                  <div className="flex">
                    <h1 className="text-[14px] mr-[20px]">Displaying Page</h1>
                    <div className="flex">
                      <button></button>
                    </div>
                  </div>
                </div>
              </motion.div>
            </section>
            <section className="flex w-full gap-[20px] justify-between">
              <PatientAppointments />
              <PatientVisits />
            </section>
            <section className="mb-[20px]">
              <h1 className="font-medium">All available Nurses today</h1>
              <ScrollArea className="w-full whitespace-nowrap rounded-md ">
                <div className="flex overflow-x-auto gap-[16px]">
                  <Slide Profile={Woman1} Name="Oluwatobi Fatherson" Specialist="Gynecology" SubSpecialist="Gynecology"/>
                  <Slide Profile={Man1} Name="Oluwatobi Fatherson" Specialist="Gynecology" SubSpecialist="Gynecology"/>
                  <Slide Profile={Woman2} Name="Oluwatobi Fatherson" Specialist="Gynecology" SubSpecialist="Gynecology"/>
                  <Slide Profile={Woman3} Name="Oluwatobi Fatherson" Specialist="Gynecology" SubSpecialist="Gynecology"/>
                  <Slide Profile={Woman1} Name="Oluwatobi Fatherson" Specialist="Gynecology" SubSpecialist="Gynecology"/>
                  <Slide Profile={Woman1} Name="Oluwatobi Fatherson" Specialist="Gynecology" SubSpecialist="Gynecology"/>
                  <Slide Profile={Woman1} Name="Oluwatobi Fatherson" Specialist="Gynecology" SubSpecialist="Gynecology"/>
                </div>
              <ScrollBar orientation="horizontal" />
              </ScrollArea>
            </section>
          </main>
        </div>
      </div>
    </>
  );
};

export default Dashboard;


// TO DO: tooltip, table label transparent bg, entire table
