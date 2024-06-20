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

import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"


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
        <div className="min-w-[300px] border">
          <div className="h-[104px] flex justify-between items-center border border-r-0 pl-[14px] pr-[14px]">
            <Image src={Logo} height={40} width={150} alt="Logo"  />
            <Image src={Sidebarleft} height={20} width={20} alt="Sidebar left" />
          </div>
        </div>
        <div className="flex flex-col w-full lg:max-w-[1020px] mr-[40px]">
          <header className="flex h-[104px] items-center justify-end p-4 ">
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
                <h1 className="text-[14px] font-semibold ">Erewharighe, Sarah Ebierelayefa</h1>
                <p className="text-[14px] text-[#878787] font-light">sarah.ebiere@gmail.com</p>
              </div>
              <div id="dropdown" className="ml-2">
                <Image src={Arrowdown} height={0.69} width={0.69} alt="Arrow down" />
              </div>
            </div>
          </header>
          <main className="ml-[40px] mt-[40px] flex-grow">
            <motion.div
            whileHover={{ scale: 1.02, y:10 }}
            className=" h-[200px] flex justify-between items-center p-[20px] bg-[#5647FF] text-white rounded-xl hover:shadow-2xl">
              <div className="flex flex-col w-[637px]">
                <p className="text-[20px] font-medium">Welcome,</p>
                <span className="text-[40px] mb-[8px] font-extrabold font-[BricolageGrotesque]">Erewharighe, Sarah Ebierelayefa</span>
                <p className="text-[16px]">
                  You are logged in as a Service Administrator to oversee the registration of Out-Patients. We wish you all the best today.
                </p>
              </div>
              <div className="flex flex-col items-end">
                <Image src={CloseButton} height={40} width={40} alt="Close" className="cursor-pointer mt-[20px]" />
                <Button className="bg-white text-black font-semibold w-[140px] mt-[91px] mb-[20px] hover:bg-black hover:text-white" rounded="lg">Update Profile</Button>
              </div>
            </motion.div>
            <div className="flex my-[48px] items-center justify-between">
              <div className="w-full"><Input rounded="pill" size="lg"
               placeholder="Search by modules and add to sidebar" className="mr-4 font-light" /></div>
              <div className="flex items-center">
                <Button rounded="pill" size="lg" className="mr-4 w-[250px] font-medium bg-[#5647FF] hover:bg-black shadow-lg">Search Module</Button>
                <Image src={CloseButton} height={40} width={40} alt="Close" className="cursor-pointer" />
              </div>
            </div>
            <section className="flex flex-wrap justify-between">
              {[...Array(4)].map((_, index) => (
                <motion.div
                whileHover={{ 
                  scale: 1.02,
                  y:-10
                 }}
                key={index} 
                className="max-w-[275px] min-w-[225px] gap-[30px] min-h-[140px] border hover:shadow-xl rounded-xl p-[16px] mb-[24px] flex flex-col justify-between hover:bg-[#FAFAFA] text-[#232323]">
                  <div className="flex justify-between items-center">
                    <motion.div whileHover={{ rotate: 360 }}><Image src={FlashIcon} width={22} height={22} alt="Flash icon" /></motion.div>
                    <div className=""><Select className="text-sm" placeholder="Monthly" /></div>
                  </div>
                  <div className="mt-[8.5px]">
                    <h1 className="text-[14px] font-semibold">Total Patients Registered</h1>
                    <h1 className="text-[24px] mt-[12px] mb-[2px] font-bold">80,020</h1>
                    <div className="flex items-center">
                      <Image height={16} width={16} src={UpTrend} alt="Up trend" />
                      <p className="ml-1 text-sm font-semibold text-[#069035]">+65% encountered</p>
                    </div>
                  </div>
                </motion.div>
              ))}
             
            </section>
            <section className="flex gap-[24px]">
              <motion.div 
              whileHover={{ scale: 1.02, y:-10 }}
              className="min-w-[340px] min-h-[260px] border hover:shadow-xl hover:bg-[#FAFAFA] rounded-2xl mb-[20px] flex flex-col  text-[#232323]">
                <div className="h-[55px] p-[12px] flex justify-between items-center border border-x-0 border-t-0">
                  <div className="cursor-default"><h1 className="font-semibold">Doctors on sit today</h1></div>
                  <div className="flex items-center cursor-pointer"><h1 className="text-sm font-semibold text-[#1B08FD]">See all</h1><Image alt="Diagonal Arrow" src={Darrow} height={20} width={20 }/></div>
                </div>
                <div className="flex flex-col m-auto items-center">
                  {[...Array(3)].map((_, index) => (
                    <div key={index} className="p-[6px]">
                      <div  className="flex items-center p-[12px] rounded-lg hover:bg-[#F5F5F5] justify-between">
                        <div className="mr-2 flex items-center">
                          <Image src={Avatar} alt="Avatar" width={40} height={40} className="mr-[12px]" />
                          <div>
                            <h1 className="text-[14px] font-semibold">Dr. Annabel Ugochi Emmanuel </h1>
                            <p className="text-[14px] text-[#878787] font-light">Surgeon</p>
                          </div>
                        </div>
                        <button className="ml-2 items-center">
                          <Image alt="Right Arrow" src={Rarrow} width={16} height={16} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
              <motion.div 
              whileHover={{ scale: 1.02, y:-10}}
              className="w-full min-h-[260px] border hover:shadow-xl hover:bg-[#FAFAFA] rounded-xl mb-[20px] flex flex-col p-[20px] text-[#232323]">
                <div id="top-half">
                  <div className="font-semibold mb-[16px] flex items-center text-sm">
                    <div className="shadow-lg mr-[2px]"><Image alt="time" src={Clock} height={13.3} width={13.3}/></div>
                    <p>Patient Registered</p>
                    <div className="flex ml-[4px]">
                      <h1>-</h1>
                      <h1 className="ml-[-3px]">-</h1>
                    </div>
                    <p className="ml-[4px]">33 mins ago</p>
                  </div>
                  <div className="mb-[10px] w-auto">
                    <Tooltip className="text-black bg-[#FFE247] font-semibold" rounded="lg" color="secondary" placement="top" content={"MR068443"} arrowClassName=" text-[] ">
                      <h1 className="text-[24px] font-semibold max-w-[334px]">Abraham, Gift Ebideseghabofa</h1>
                    </Tooltip>
                  </div>
                  <div>
                    <div className=" h-[37px] text-sm">
                      <table className="border-collapse w-[450px] h-[30px] border-spacing-30" >
                        <tbody>
                          <tr className="text-sm text-left text-[#878787]">
                            <th className="font-normal">Country</th>
                            <th className="font-normal">State of Origin</th>
                            <th className="font-normal">Gender</th>
                            <th className="font-normal">Genotype</th>
                            <th className="font-normal">Blood Group</th>
                          </tr>
                        </tbody>
                        <tbody>
                          <tr>
                            <td className="font-semibold">Nigeria</td>
                            <td className="font-semibold">Lagos</td>
                            <td className="font-semibold">Female</td>
                            <td className="font-semibold">AA</td>
                            <td className="font-semibold">A+</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
                <div className="flex items-center mt-[-25px] mb-[-25px]">
                  <div className="border-b border-[#DCDCDC] w-full"></div>
                  <div><Image alt="star" src={Star} width={94} height={94}/></div>
                </div>
                <div id="bottom-half" className="text-[#878787]">
                  <div className="font-semibold mb-[16px] flex items-center text-sm">
                    <div className="shadow-lg mr-[2px]"><Image alt="time" src={Fadedclock} height={13.3} width={13.3}/></div>
                    <p>Patient Registered</p>
                    <div className="flex ml-[4px]">
                      <h1>-</h1>
                      <h1 className="ml-[-3px]">-</h1>
                    </div>
                    <p className="ml-[4px]">43 mins ago</p>
                  </div>
                  <div className="mb-[10px]"><h1 className="text-[24px] font-semibold max-w-[334px]">Adomako, Manuel Agyapong</h1></div>
                  <div>
                    <div className=" h-[37px] text-sm">
                      <table className="border-collapse w-[450px] h-[30px] border-spacing-30" >
                        <tbody>
                          <tr className="text-sm text-left text-[#878787]">
                            <th className="font-normal">Country</th>
                            <th className="font-normal">State of Origin</th>
                            <th className="font-normal">Gender</th>
                            <th className="font-normal">Genotype</th>
                            <th className="font-normal">Blood Group</th>
                          </tr>
                        </tbody>
                        <tbody>
                          <tr>
                            <td className="font-semibold">Nigeria</td>
                            <td className="font-semibold">Lagos</td>
                            <td className="font-semibold">Female</td>
                            <td className="font-semibold">AA</td>
                            <td className="font-semibold">A+</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              </motion.div>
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
                <DataTable columns={columns} data={data} />
                <div className="flex w-full absolute bottom-0 p-[20px] justify-between">
                  <div className="flex">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="outline" className="font-semibold">25 Per  Page</Button>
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
            <section className="flex h-[520px] w-full gap-[20px] justify-between">
              <motion.div 
                whileHover={{ scale: 1.02, y:-10}}
                className="relative min-h-[full] p-[24px] w-[480px] border hover:shadow-xl rounded-xl mb-[20px] flex flex-col text-[#232323]">
                <div className="flex justify-between text-gray-800">
                  <div className="flex flex-col">
                    <h1 className="text-[14px] font-semibold">Patient Appointments</h1>
                    <div className="flex items-center"> 
                      <h1 className="text-[24px] font-bold">80,020</h1>
                      <div className="ml-[6px] flex">
                        <Image height={16} width={16} src={UpTrend} alt="Up trend" />
                        <p className="ml-1 text-sm font-semibold text-[#069035]">+65% encountered</p>
                      </div>
                    </div>
                  </div>
                  <div>
                    <div className=""><Select className="text-sm" placeholder="Monthly" /></div>
                  </div>
                </div>
                <div className="my-auto ml-[-30px]">
                  <PieChart />
                </div>
              </motion.div>
              <motion.div 
                whileHover={{ scale: 1.02, y:-10}}
                className="min-h-[full] w-[480px] p-[24px] border hover:shadow-xl rounded-xl mb-[20px] flex flex-col text-[#232323]">
                <div className="flex justify-between text-gray-800">
                  <div className="flex flex-col">
                    <h1 className="text-[14px] font-semibold">Patients Visits by Departments</h1>
                    <div className="flex items-center"> 
                      <h1 className="text-[24px] font-bold">930</h1>
                      <div className="ml-[6px] flex">
                        <Image height={16} width={16} src={UpTrend} alt="Up trend" />
                        <p className="ml-1 text-sm font-semibold text-[#069035]">+65% encountered</p>
                      </div>
                    </div>
                  </div>
                  <div>
                    <div className=""><Select className="text-sm" placeholder="Today" /></div>
                  </div>
                </div>
                <div className="flex my-auto">
                  <Visits />
                </div>
              </motion.div>
            </section>
            <section className="mb-[20px]">
              <h1 className="font-medium">All available Nurses today</h1>
              <ScrollArea className="w-full whitespace-nowrap rounded-md">
                <div className="flex overflow-x-auto gap-[16px]">
                  <Slide Profile={Woman1} Name="Oluwatobi Fatherson" Specialist="Gynecology" SubSpecialist="Gynecology"/>
                  <Slide Profile={Man1} Name="Oluwatobi Fatherson" Specialist="Gynecology" SubSpecialist="Gynecology"/>
                  <Slide Profile={Woman2} Name="Oluwatobi Fatherson" Specialist="Gynecology" SubSpecialist="Gynecology"/>
                  <Slide Profile={Woman3} Name="Oluwatobi Fatherson" Specialist="Gynecology" SubSpecialist="Gynecology"/>
                  <Slide Profile={Woman1} Name="Oluwatobi Fatherson" Specialist="Gynecology" SubSpecialist="Gynecology"/>
                  <Slide Profile={Woman1} Name="Oluwatobi Fatherson" Specialist="Gynecology" SubSpecialist="Gynecology"/>
                  <Slide Profile={Woman1} Name="Oluwatobi Fatherson" Specialist="Gynecology" SubSpecialist="Gynecology"/>
                </div>
              <ScrollBar color="#232323" orientation="horizontal" />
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
