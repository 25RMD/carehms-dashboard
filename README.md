# CareHMS Dashboard — Hospital Management System Frontend

The web dashboard for a hospital management system, used by front-desk and clinical staff to register patients, manage records and follow hospital activity. It's built with **Next.js** and works with the [CareHMS API](https://github.com/25RMD/carehms-api).

## Features

- **Staff and admin login** pages
- **Dashboard** with summary cards, patient-visit and appointment charts (Recharts), active doctors, recent registrations and an info bar
- **Patient records** in a searchable, sortable table (TanStack Table), plus an "awaiting billing" queue
- **Patient registration form** with schema validation (React Hook Form + Yup) and international phone number input and validation
- **Configurable options** management
- Toast notifications, modals, dropdowns and tooltips built on accessible Radix UI / shadcn/ui primitives
- Light and dark themes with `next-themes`

## Tech stack

- **Next.js** (App Router), **React**
- **Tailwind CSS**, shadcn/ui, Radix UI, Headless UI, RizzUI
- React Hook Form, Yup, google-libphonenumber
- TanStack Table, Recharts, Embla Carousel
- Axios for API calls

## Project structure

```
app/dashboard/
├── page.js           # dashboard overview
├── login/            # staff login
├── login-admin/      # admin login
├── patients/         # patient records
├── form/             # patient registration
└── options/          # option management
components/
├── shared/dashboard/ # cards, charts, tables, sidebar, search
└── ui/               # shadcn/ui components
```

## Running locally

```bash
npm install
npm run dev   # http://localhost:3000
```

Start the [CareHMS API](https://github.com/25RMD/carehms-api) first so the dashboard has live data.
