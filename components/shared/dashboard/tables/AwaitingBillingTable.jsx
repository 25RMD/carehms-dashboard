"use client";

import React, { useEffect, useState } from 'react';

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
  getFilteredSelectedRowModel,
} from "@tanstack/react-table";

import { createPortal } from 'react-dom';


import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card";

import { ArrowUpDown, ChevronDown, MoreHorizontal, MoreVertical } from "lucide-react";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

import Image from "next/image";

import { Checkbox } from "@/components/ui/checkbox";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import {
  MagnifyingGlassIcon,
  ArrowRightIcon,
  CurrencyDollarIcon,
} from "@heroicons/react/24/outline";

import {
  ChevronLeftIcon,
  ChevronRightIcon,
  DoubleArrowLeftIcon,
  DoubleArrowRightIcon,
} from "@radix-ui/react-icons";



import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  } from "@/components/ui/select";

import Cross from '@/public/dashboardIcons/plus.svg';
import Darrow from '@/public/dashboardIcons/Darrow.svg';
import Flag from '@/public/dashboardIcons/Flag.svg';
import RedFlag from '@/public/dashboardIcons/RedFlag.svg';
import Warning from '@/public/dashboardIcons/warning.svg';
import Avatar from '@/public/dashboardIcons/avatar.png';
import FileIcon from '@/public/dashboardIcons/file.svg';
import PopupCard from '@/components/shared/dashboard/Pop.jsx';



const data = [
  {
      PatientInfo: "pending1",
      MR: "728ed52f",
      Bill: "999,999", // Assuming Bill is part of the visitID or related info
      OldBills: false, // Assuming Old Bills are part of the visitID or related info
      Department: "pending",
      Action: "pending",
      email: "pending1@example.com" // Example email for illustration
  },
  {
      PatientInfo: "pending2",
      MR: "728ed52",
      Bill: "999,999",
      OldBills: true,
      Department: "pending",
      Action: "pending",
      email: "pending2@example.com" // Example email for illustration
  },
  {
      PatientInfo: "pending3",
      MR: "728ed5",
      Bill: "999,999",
      OldBills: false,
      Department: "pending",
      Action: "pending",
      email: "pending3@example.com" // Example email for illustration
  },
  {
      PatientInfo: "pending",
      MR: "728ed",
      Bill: "999,999",
      OldBills: false,
      Department: "pending",
      Action: "pending",
      email: "pending@example.com" // Example email for illustration
  },
  {
      PatientInfo: "pending",
      MR: "728e",
      Bill: "999,999",
      OldBills: true,
      Department: "pending",
      Action: "pending",
      email: "pending@example.com" // Example email for illustration
  }
];







  export default function DataTableDemo() {
    const [sorting, setSorting] = useState([]);
    const [columnFilters, setColumnFilters] = useState([]);
    const [columnVisibility, setColumnVisibility] = useState({});
    const [rowSelection, setRowSelection] = useState({});
    const [position, setPosition] = useState("bottom");

    const columns = [
      {
        id: "select",
        header: ({ table }) => (
          <Checkbox
            checked={
              table.getIsAllPageRowsSelected() ||
              (table.getIsSomePageRowsSelected() && "indeterminate")
            }
            onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
            aria-label="Select all"
          />
        ),
        cell: ({ row }) => (
          <Checkbox
            className="custom-checkbox"
            checked={row.getIsSelected()}
            onCheckedChange={(value) => row.toggleSelected(!!value)}
            aria-label="Select row"
          />
        ),
        enableSorting: false,
        enableHiding: false,
      },
      {
        accessorKey: "PatientInfo",
        header: ({ column }) => {
          return (
            <Button
              className="p-0 m-0 text-[14px] font-semibold"
              variant="ghost"
              onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
            >
            Patient Information
            </Button>
          );
        },
        cell: ({ row }) => 
        <div className="lowercase flex items-center">
          <Image src={Avatar} height={48} width={48}/>
          <div className="flex flex-col ml-2 max-w-fit">
            {row.getValue("PatientInfo")}
          </div>
        </div>
      },
      {
        accessorKey: "MR",
        header: "MR. No",
        cell: ({ row }) => (
          <div className="capitalize">{row.getValue("MR")}</div>
        ),
      },
      {
        accessorKey: "Bill",
        header: ({ column }) => {
          return (
            <Button
              className="p-0 text-[14px] font-semibold"
              variant="ghost"
              onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
            >
              Bill
            </Button>
          );
        },
        cell: ({ row }) => <div className="lowercase">{row.getValue("Bill")}</div>,
      },
      {
        accessorKey: "OldBills",
        header: ({ column }) => {
          return (
            <div className="flex gap-[5.3px]">
              Old Bills
              <Image src={Warning} width={15.3} height={15.3}/>
            </div>
          );
        },
        cell: ({ row }) => {
          const [isValid, setIsValid] = useState(false);

          useEffect(() => {
            setIsValid(row.getValue("OldBills"));
          })
          return (
            <div className="capitalize w-[80px] flex justify-center">
              {!isValid && (<Image src={Flag} />)}
              {isValid && (<Image src={RedFlag} />)}

            </div>
          )
        },
      },
      {
        accessorKey: "Department",
        header: "Department",
        cell: ({ row }) => (
          <div className="capitalize">{row.getValue("Department")}</div>
        ),
      },
      {
        id: "actions",
        header: "Actions",
        enableHiding: false,
        cell: ({ row }) => {
          
    
          return (
            <div>
              <Button className="w-[113px] h-[37px] bg-[#F5F5F5] rounded-full text-black gap-[10.4px] hover:bg-[#DCDCDC]">
                Open Bill <Image src={Cross} width={11.2} height={11.2}/>
              </Button>
            </div>
          );
        },
      },
    ];
  
    const table = useReactTable({
      data,
      columns,
      onSortingChange: setSorting,
      onColumnFiltersChange: setColumnFilters,
      getCoreRowModel: getCoreRowModel(),
      getPaginationRowModel: getPaginationRowModel(),
      getSortedRowModel: getSortedRowModel(),
      getFilteredRowModel: getFilteredRowModel(),
      onColumnVisibilityChange: setColumnVisibility,
      onRowSelectionChange: setRowSelection,
      state: {
        sorting,
        columnFilters,
        columnVisibility,
        rowSelection,
      },
    });
  
    return (
      <div className="">
        <div className="flex items-center p-[20px] justify-between min-h-[77px] ">
          <Input
            className="w-[280px]"
            prefix={<MagnifyingGlassIcon className="ml-[17px] mr-[17px] w-4" />}
            placeholder="Search everything today"
            value={(table.getColumn("MR")?.getFilterValue() || "")}
            onChange={(event) => table.getColumn("MR")?.setFilterValue(event.target.value)}
          />
          <div className="flex gap-[12px]">
            <div className="flex">
              <Button variant="outline" className="bg-white border w-[169px] h-[37px] text-[14px] text-[#011307] items-center">
                Select Patient By
                <Image src={Cross} className="ml-[13px]" width={14} height={14} alt="cross" />
              </Button>
            </div>
            <div className="flex">
              <Button variant="outline" className="bg-white border w-[103px] h-[37px] text-[14px] text-[#011307] items-center">
                Export
                <Image src={Cross} className="ml-[13px]" width={14} height={14} alt="cross" />
              </Button>
            </div>
            <Button rounded="lg" variant="outline" className="bg-[#4C3DFF] h-[37px] text-[14px] text-white items-center">
            Walk-through Patient
            </Button>
          </div>
        </div>
        <div className="overflow-x-auto">
          <Table className="w-full border-l-0 border-r-0">
            <TableHeader className="bg-[#FAFAFA] text-left text-black font-bold border-b">
              {table.getHeaderGroups().map((headerGroup) => (
                <TableRow key={headerGroup.id} className="p-[8px]">
                  {headerGroup.headers.map((header) => {
                    return (
                      <TableHead key={header.id} className="text-[14px]">
                        {header.isPlaceholder ? null : flexRender(header.column.columnDef.header, header.getContext())}
                      </TableHead>
                    );
                  })}
                </TableRow>
              ))}
            </TableHeader>
            <TableBody>
              {table.getRowModel().rows?.length ? (
                table.getRowModel().rows.map((row) => (
                  <TableRow key={row.id} data-state={row.getIsSelected() && "selected"} className=" border-b-0">
                    {row.getVisibleCells().map((cell) => (
                      <TableCell key={cell.id} className="truncate text-sm border-b-0 h-[56px]">
                        {flexRender(cell.column.columnDef.cell, cell.getContext())}
                      </TableCell>
                    ))}
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={columns.length} className="h-24 text-center">
                    No results.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
        <div className="flex w-full bottom-0 p-[20px] gap-[0px] justify-center items-center">
          <h1 className='text-[#1B08FD] text-sm font-semibold hover:underline hover:cursor-pointer'><a>See incoming billings transaction for today</a></h1>
          <Image src={Darrow} />
        </div>
      </div>
    );
  }