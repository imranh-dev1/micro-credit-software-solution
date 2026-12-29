import { SidebarItems } from "@/types";
import { DashboardNavMenuItems } from "@/types/dashboard-nav.types";
import {
  LayoutDashboard,
  Users,
  Wallet,
  FileChartColumn,
  ClipboardList,
  HandCoins,
  PiggyBank,
  UserRoundPen,
  LockKeyhole,
  UsersRound,
  CalendarDays,
  CalendarRange,
  FilePlus,
  CalendarClock,
  Percent,
  Coins,
  Landmark,
  Workflow,
  ArrowLeftRight,
  Banknote,
  RotateCcw,
  UserPlus,
} from "lucide-react";

const routePrefix = "/dashboard/loan-officer";

export const LOAN_OFFICER_ROUTES: SidebarItems = [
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

export const LOAN_OFFICER_NAV_ROUTES: DashboardNavMenuItems = [
  {
    title: "Home",
    url: routePrefix,
  },
  {
    title: "Account Settings",
    items: [
      {
        title: "Update My Account",
        icon: UserRoundPen,
        url: `${routePrefix}/my-account`,
      },
      {
        title: "Change Password",
        icon: LockKeyhole,
        url: `${routePrefix}/change-password`,
      },
    ],
  },
  {
    title: "Samity Management",
    items: [
      {
        title: "Samity Setup",
        icon: UsersRound,
        url: `${routePrefix}/samity-setup`,
      },
      {
        title: "Meeting Day Change",
        icon: CalendarDays,
        url: `${routePrefix}/meeting-day-change`,
      },
    ],
  },
  {
    title: "Member Management",
    items: [
      {
        title: "Member Info",
        icon: UsersRound,
        url: `${routePrefix}/member-info`,
      },
      {
        title: "Member Share",
        icon: HandCoins,
        url: `${routePrefix}/member-share`,
      },
    ],
  },
  {
    title: "Loan & Savings Opening",
    url: `${routePrefix}/loan-savings-opening`,
  },
  {
    title: "Opening Management",
    items: [
      {
        title: "Daily Opening",
        icon: CalendarDays,
        url: `${routePrefix}/daily-opening`,
      },
      {
        title: "Weekly & Monthly Opening",
        icon: CalendarRange,
        url: `${routePrefix}/weekly-monthly-opening`,
      },
    ],
  },
  {
    title: "Collection & Savings",
    items: [
      {
        title: "Collection Generate",
        icon: FilePlus,
        url: `${routePrefix}/collection-generate`,
      },
      {
        title: "Regular Collection",
        icon: Wallet,
        url: `${routePrefix}/regular-collection`,
      },
      {
        title: "Irregular Collection",
        icon: CalendarClock,
        url: `${routePrefix}/irregular-collection`,
      },
      {
        title: "Savings Refund",
        icon: HandCoins,
        url: `${routePrefix}/savings-refund`,
      },
      {
        title: "Savings Interest Calculation",
        icon: Percent,
        url: `${routePrefix}/savings-interest-calculation`,
      },
      {
        title: "MSS or FDR Opening",
        icon: PiggyBank,
        url: `${routePrefix}/mss-fdr-opening`,
      },
      {
        title: "MSS Collection",
        icon: Coins,
        url: `${routePrefix}/mss-collection`,
      },
      {
        title: "Monthly Collection",
        icon: CalendarDays,
        url: `${routePrefix}/monthly-collection`,
      },
      {
        title: "MBS / Pension Opening",
        icon: Landmark,
        url: `${routePrefix}/mbs-pension-opening`,
      },
      {
        title: "MBS / Pension Process",
        icon: Workflow,
        url: `${routePrefix}/mbs-pension-process`,
      },
      {
        title: "MBS / Pension Debit-Credit",
        icon: ArrowLeftRight,
        url: `${routePrefix}/mbs-pension-debit-credit`,
      },
      {
        title: "Pension Payment",
        icon: Banknote,
        url: `${routePrefix}/pension-payment`,
      },
      {
        title: "Member Share Refund",
        icon: RotateCcw,
        url: `${routePrefix}/member-share-refund`,
      },
      {
        title: "New Member Savings Collection",
        icon: UserPlus,
        url: `${routePrefix}/new-member-savings-collection`,
      },
    ],
  },
];
