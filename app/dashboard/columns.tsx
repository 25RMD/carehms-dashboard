"use client";

import { ColumnDef } from "@tanstack/react-table"

// Define the shape of the data for documentation purposes
/**
 * @typedef {Object} Payment
 * @property {string} id - The unique identifier for the payment
 * @property {number} amount - The amount of the payment
 * @property {"pending" | "processing" | "success" | "failed"} status - The status of the payment
 * @property {string} email - The email associated with the payment
 */

// Define the columns array
export const columns = [
  {
    accessorKey: "MR",
    header: "Mr No",
  },
  {
    accessorKey: "patientInfo",
    header: "Patient full name & Photo",
  },
  {
    accessorKey: "visitingID",
    header: "Visiting ID",
  },
  {
    accessorKey: "gender",
    header: "Gender",
  },
  {
    accessorKey: "email",
    header: "Email",
  },
  {
    accessorKey: "ConsultingDept",
    header: "Consulting Dept.",
  },
  {
    accessorKey: "datedCreated",
    header: "Dated Created",
  },
  {
    accessorKey: "action",
    header: "Action",
  },
];
