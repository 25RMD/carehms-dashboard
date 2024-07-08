"use client";

import React, { useState } from 'react';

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
} from "@tanstack/react-table";

import { createPortal } from 'react-dom';


import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card";

import { ArrowUpDown, ChevronDown, MoreHorizontal } from "lucide-react";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

import Image from "next/image";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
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

import Cross from '@/public/dashboardIcons/plus.svg';
import Avatar from '@/public/dashboardIcons/avatar.png';
import FileIcon from '@/public/dashboardIcons/file.svg';
import PopupCard from '@/components/shared/dashboard/Pop.jsx';

  const data = [
    {
      MR: "728ed52f",
      patientInfo: "pending1",
      visitID: "pending",
      opType: "pending",
      gender: "pending",
      availableDoctors: "pending",
      visitDept: "pending",
      dateCreated: "pending",
      action: "pending",
    },
    {
      MR: "728ed52f",
      patientInfo: "pending2",
      visitID: "pending",
      opType: "pending",
      gender: "pending",
      availableDoctors: "pending",
      visitDept: "pending",
      dateCreated: "pending",
      action: "pending",
    },
    {
      MR: "728ed52f",
      patientInfo: "pending3",
      visitID: "pending",
      opType: "pending",
      gender: "pending",
      availableDoctors: "pending",
      visitDept: "pending",
      dateCreated: "pending",
      action: "pending",
    },
    {
      MR: "728ed52f",
      patientInfo: "pending",
      visitID: "pending",
      opType: "pending",
      gender: "pending",
      availableDoctors: "pending",
      visitDept: "pending",
      dateCreated: "pending",
      action: "pending",
    },
    {
      MR: "728ed52f",
      patientInfo: "pending",
      visitID: "pending",
      opType: "pending",
      gender: "pending",
      availableDoctors: "pending",
      visitDept: "pending",
      dateCreated: "pending",
      action: "pending",
    },
    
  ];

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
          checked={row.getIsSelected()}
          onCheckedChange={(value) => row.toggleSelected(!!value)}
          aria-label="Select row"
        />
      ),
      enableSorting: false,
      enableHiding: false,
    },
    {
      accessorKey: "MR",
      header: "Mr. No",
      cell: ({ row }) => (
        <div className="capitalize">{row.getValue("MR")}</div>
      ),
    },
    {
      accessorKey: "patientInfo",
      header: ({ column }) => {
        return (
          <Button
            className="p-0 m-0 text-[13px]"
            variant="ghost"
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          >
          Patient full name & Photo
            <ArrowUpDown className="ml-2 h-4 w-4" />
          </Button>
        );
      },
      cell: ({ row }) => 
      <div className="lowercase flex items-center">
        <Image src={Avatar}/>
        <div className="flex flex-col ml-2 max-w-fit">
          {row.getValue("patientInfo")}
        </div>
      </div>
    },
    {
      accessorKey: "visitID",
      header: ({ column }) => {
        return (
          <Button
            className="p-0 text-[13px]"
            variant="ghost"
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          >
            Visit ID
            <ArrowUpDown className="ml-2 h-4 w-4" />
          </Button>
        );
      },
      cell: ({ row }) => <div className="lowercase">{row.getValue("visitID")}</div>,
    },
    {
      accessorKey: "opType",
      header: "OP Type",
      cell: ({ row }) => (
        <div className="capitalize">{row.getValue("opType")}</div>
      ),
    },
    {
      accessorKey: "gender",
      header: "Gender",
      cell: ({ row }) => (
        <div className="capitalize">{row.getValue("gender")}</div>
      ),
    },
    {
      accessorKey: "availableDoctors",
      header: ({ column }) => {
        return (
          <Button
            className="p-0 text-[14px]"
            variant="ghost"
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          >
            Visiting Doctor on sit
            <ArrowUpDown className="ml-2 h-4 w-4" />
          </Button>
        );
      },
      cell: ({ row }) => 
      <div className="lowercase flex items-center">
        <Image src={Avatar}/>
        <div className="flex flex-col ml-2">
          {row.getValue("patientInfo")}
        </div>
      </div>
    },
    {
      accessorKey: "visitDept",
      header: "Visit Dept.",
      cell: ({ row }) => (
        <div className="capitalize">{row.getValue("visitDept")}</div>
      ),
    },
    {
      accessorKey: "dateCreated",
      header: "Registered",
      cell: ({ row }) => (
        <div className="capitalize">{row.getValue("dateCreated")}</div>
      ),
    },
    {
      id: "actions",
      header: "Actions",
      enableHiding: false,
      cell: ({ row }) => {
        const [isPopupVisible, setIsPopupVisible] = useState(false);
  
        const togglePopup = () => {
          setIsPopupVisible(!isPopupVisible);
        };
  
        return (
          <div className="relative">
            <Button variant="ghost" className="h-8 w-8 p-0" onClick={togglePopup}>
              <span className="sr-only">Open menu</span>
              <MoreHorizontal className="h-4 w-4" />
            </Button>
            {isPopupVisible && (
              <div className="absolute top-0 left-0 z-50">
                <PopupCard closePopup={togglePopup} isVisible={true} />
              </div>
            )}
          </div>
        );
      },
    },
  ];


  export default function DataTableDemo() {
    const [sorting, setSorting] = useState([]);
    const [columnFilters, setColumnFilters] = useState([]);
    const [columnVisibility, setColumnVisibility] = useState({});
    const [rowSelection, setRowSelection] = useState({});
  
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
        <div className="">
          <Table className="border-l-0 border-r-0 ">
            <TableHeader className="bg-[#F5F5F5] text-left text-black font-bold">
              {table.getHeaderGroups().map((headerGroup) => (
                <TableRow key={headerGroup.id} className="">
                  {headerGroup.headers.map((header) => {
                    return (
                      <TableHead key={header.id} className="text-[14px] ">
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
                  <TableRow key={row.id} data-state={row.getIsSelected() && "selected"} className="h-[56px]">
                    {row.getVisibleCells().map((cell) => (
                      <TableCell key={cell.id} className="truncate text-sm">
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
      </div>
    );
  }