import {
  LayoutDashboard,
  Users,
  Wallet,
  FileChartColumn,
  ClipboardList,
  HandCoins,
  PiggyBank,
} from "lucide-react";

const routePrefix = "/dashboard/loan-officer";

export const LOAN_OFFICER_ROUTES = [
  {
    title: "Dashboard",
    icon: LayoutDashboard,
    isActive: true,
    items: [
      {
        title: "Overview",
        url: routePrefix,
      },
      {
        title: "Today",
        url: `${routePrefix}/today`,
      },
      {
        title: "Yesterday",
        url: `${routePrefix}/yesterday`,
      },
    ],
  },
  {
    title: "Member Management",
    icon: Users,
    items: [
      {
        title: "Member List",
        url: `${routePrefix}/member-list`,
      },
      {
        title: "Member Profile",
        url: `${routePrefix}/member-profile`,
      },
      {
        title: "Member Admission",
        url: `${routePrefix}/member-admission`,
      },
      {
        title: "Dropout Member List",
        url: `${routePrefix}/dropout-member-list`,
      },
      {
        title: "Samity List",
        url: `${routePrefix}/samity-list`,
      },
    ],
  },
  {
    title: "Loan Management",
    icon: HandCoins,
    items: [
      {
        title: "Loan Application",
        url: `${routePrefix}/loan-application`,
      },
      {
        title: "Loan Application List",
        url: `${routePrefix}/loan-application-list`,
      },
      {
        title: "Loan Disbursement",
        url: `${routePrefix}/loan-disbursement`,
      },
      {
        title: "Loan Collection",
        url: `${routePrefix}/loan-collection`,
      },
      {
        title: "Loan Payment Schedule",
        url: `${routePrefix}/loan-payment-schedule`,
      },
      {
        title: "Current Loan Due",
        url: `${routePrefix}/current-loan-due`,
      },
      {
        title: "Loan Overdue",
        url: `${routePrefix}/loan-overdue`,
      },
      {
        title: "Full Paid Loan List",
        url: `${routePrefix}/full-paid-loan-list`,
      },
    ],
  },
  {
    title: "Savings Management",
    icon: PiggyBank,
    items: [
      {
        title: "Savings Collection",
        url: `${routePrefix}/savings-collection`,
      },
      {
        title: "Savings Refund",
        url: `${routePrefix}/savings-refund`,
      },
      {
        title: "Savings Balance",
        url: `${routePrefix}/savings-balance`,
      },
      {
        title: "MSP/DPS Collection",
        url: `${routePrefix}/msp-dps-collection`,
      },
      {
        title: "MSP/DPS Settlement",
        url: `${routePrefix}/msp-dps-settlement`,
      },
    ],
  },
  {
    title: "Collection Management",
    icon: Wallet,
    items: [
      {
        title: "Daily Collection",
        url: `${routePrefix}/daily-collection`,
      },
      {
        title: "Collection Sheet",
        url: `${routePrefix}/collection-sheet`,
      },
      {
        title: "Collection History",
        url: `${routePrefix}/collection-history`,
      },
      {
        title: "Daily Collection Summary",
        url: `${routePrefix}/daily-collection-summary`,
      },
    ],
  },
  {
    title: "Regular Report",
    icon: FileChartColumn,
    items: [
      {
        title: "Collection Sheet Daily",
        url: `${routePrefix}/collection-sheet-daily`,
      },
      {
        title: "Collection Sheet Monthly",
        url: `${routePrefix}/collection-sheet-monthly`,
      },
      {
        title: "Collection Posted Report",
        url: `${routePrefix}/collection-posted-report`,
      },
      {
        title: "Loan Overdue Advance Report",
        url: `${routePrefix}/loan-overdue-advance-report`,
      },
      {
        title: "Loan Payment Schedule",
        url: `${routePrefix}/loan-payment-schedule-report`,
      },
      {
        title: "MSP/DPS Collection Sheet",
        url: `${routePrefix}/msp-dps-collection-sheet`,
      },
      {
        title: "Member Wise Sub-Ledger",
        url: `${routePrefix}/sub-ledger-report-member-wise`,
      },
      {
        title: "Recoverable and Recovery",
        url: `${routePrefix}/recoverable-and-recovery`,
      },
    ],
  },
  {
    title: "Register Report",
    icon: ClipboardList,
    items: [
      {
        title: "Admission Register",
        url: `${routePrefix}/admission-register`,
      },
      {
        title: "Loan Disburse Register",
        url: `${routePrefix}/loan-disburse-register`,
      },
      {
        title: "Loan Collection Register",
        url: `${routePrefix}/loan-collection-register`,
      },
      {
        title: "Full Paid Loan Register",
        url: `${routePrefix}/full-paid-loan-register`,
      },
      {
        title: "Loan Overdue Register",
        url: `${routePrefix}/loan-overdue-register`,
      },
      {
        title: "Current Loan Due Register",
        url: `${routePrefix}/current-loan-due-register`,
      },
      {
        title: "Savings Collection Register",
        url: `${routePrefix}/savings-collection-register`,
      },
      {
        title: "Savings Refund Register",
        url: `${routePrefix}/savings-refund-register`,
      },
      {
        title: "MSP/DPS Collection Register",
        url: `${routePrefix}/msp-dps-collection-register`,
      },
    ],
  },
];
