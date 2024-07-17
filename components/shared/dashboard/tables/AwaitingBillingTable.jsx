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
      Bill: "pending", // Assuming Bill is part of the visitID or related info
      OldBills: false, // Assuming Old Bills are part of the visitID or related info
      Department: "pending",
      Action: "pending",
      email: "pending1@example.com" // Example email for illustration
  },
  {
      PatientInfo: "pending2",
      MR: "728ed52",
      Bill: "pending",
      OldBills: true,
      Department: "pending",
      Action: "pending",
      email: "pending2@example.com" // Example email for illustration
  },
  {
      PatientInfo: "pending3",
      MR: "728ed5",
      Bill: "pending",
      OldBills: false,
      Department: "pending",
      Action: "pending",
      email: "pending3@example.com" // Example email for illustration
  },
  {
      PatientInfo: "pending",
      MR: "728ed",
      Bill: "pending",
      OldBills: false,
      Department: "pending",
      Action: "pending",
      email: "pending@example.com" // Example email for illustration
  },
  {
      PatientInfo: "pending",
      MR: "728e",
      Bill: "pending",
      OldBills: false,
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
              className="p-0 m-0 text-[14px]"
              variant="ghost"
              onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
            >
            Patient full name, Email, Photo
            </Button>
          );
        },
        cell: ({ row }) => 
        <div className="lowercase flex items-center">
          <Image src={Avatar}/>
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
              className="p-0 text-[14px]"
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
            <TableHeader className="bg-[#F5F5F5] text-left text-black font-bold">
              {table.getHeaderGroups().map((headerGroup) => (
                <TableRow key={headerGroup.id} className="">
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
        <div className="flex w-full bottom-0 p-[20px] justify-between items-center">
          <div className="flex items-center justify-between w-full px-2">
            <div className="flex-1 text-sm text-muted-foreground">
                {table.getFilteredSelectedRowModel().rows.length} of{" "}
                {table.getFilteredRowModel().rows.length} row(s) selected.
            </div>
            <div className="flex items-center space-x-6 lg:space-x-8">
              <div className="flex items-center space-x-2">
                <p className="text-sm font-medium">Rows per page</p>
                <Select
                    value={`${table.getState().pagination.pageSize}`}
                    onValueChange={(value) => {
                    table.setPageSize(Number(value));
                    }}
                >
                    <SelectTrigger className="h-8 w-[70px]">
                    <SelectValue placeholder={table.getState().pagination.pageSize} />
                    </SelectTrigger>
                    <SelectContent side="top">
                    {[10, 20, 30, 40, 50].map((pageSize) => (
                        <SelectItem key={pageSize} value={`${pageSize}`}>
                        {pageSize}
                        </SelectItem>
                    ))}
                    </SelectContent>
                </Select>
              </div>
              <div className="flex w-[100px] items-center justify-center text-sm font-medium">
                Page {table.getState().pagination.pageIndex + 1} of{" "}
                {table.getPageCount()}
              </div>
              <div className="flex items-center space-x-2">
                <Button
                    variant="outline"
                    className="hidden h-8 w-8 p-0 lg:flex"
                    onClick={() => table.setPageIndex(0)}
                    disabled={!table.getCanPreviousPage()}
                >
                    <span className="sr-only">Go to first page</span>
                    <DoubleArrowLeftIcon className="h-4 w-4" />
                </Button>
                <Button
                    variant="outline"
                    className="h-8 w-8 p-0"
                    onClick={() => table.previousPage()}
                    disabled={!table.getCanPreviousPage()}
                >
                    <span className="sr-only">Go to previous page</span>
                    <ChevronLeftIcon className="h-4 w-4" />
                </Button>
                <Button
                    variant="outline"
                    className="h-8 w-8 p-0"
                    onClick={() => table.nextPage()}
                    disabled={!table.getCanNextPage()}
                >
                    <span className="sr-only">Go to next page</span>
                    <ChevronRightIcon className="h-4 w-4" />
                </Button>
                <Button
                    variant="outline"
                    className="hidden h-8 w-8 p-0 lg:flex"
                    onClick={() => table.setPageIndex(table.getPageCount() - 1)}
                    disabled={!table.getCanNextPage()}
                >
                    <span className="sr-only">Go to last page</span>
                    <DoubleArrowRightIcon className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }