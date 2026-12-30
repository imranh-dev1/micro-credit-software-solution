import { SidebarItems } from "@/types";
import { DashboardNavMenuItems } from "@/types/dashboard-nav.types";
import {
  LayoutDashboard,
  FileChartColumn,
  Landmark,
  ClipboardList,
  UserRoundPen,
  Users,
  BriefcaseBusiness,
  Network,
  UsersRound,
  CalendarDays,
  UserRoundCog,
  HandCoins,
  ArrowRightLeft,
  CalendarRange,
  FilePlus,
  Wallet,
  CalendarClock,
  Percent,
  PiggyBank,
  Coins,
  Workflow,
  ArrowLeftRight,
  Banknote,
  RotateCcw,
  UserPlus,
  FileEdit,
  Receipt,
  LockKeyhole,
} from "lucide-react";

const routePrefix = "/dashboard/branch-manager";

export const BRANCH_MANAGER_ROUTES: SidebarItems = [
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
    title: "Branch Operations",
    icon: ClipboardList,
    items: [
      {
        title: "Employee Management",
        url: `${routePrefix}/employee-management`,
      },
      {
        title: "Member Management",
        url: `${routePrefix}/member-management`,
      },
      {
        title: "Samity Management",
        url: `${routePrefix}/samity-management`,
      },
      {
        title: "Loan Management",
        url: `${routePrefix}/loan-management`,
      },
      {
        title: "Savings Management",
        url: `${routePrefix}/savings-management`,
      },
      {
        title: "Collection Management",
        url: `${routePrefix}/collection-management`,
      },
      {
        title: "User Log Information",
        url: `${routePrefix}/user-log-information`,
      },
    ],
  },
  {
    title: "Basic Report",
    icon: FileChartColumn,
    items: [
      {
        title: "Employee List",
        url: `${routePrefix}/employee-list`,
      },
      {
        title: "Member List",
        url: `${routePrefix}/member-list`,
      },
      {
        title: "View Samity List",
        url: `${routePrefix}/view-samity-list`,
      },
      {
        title: "Dropout Member List",
        url: `${routePrefix}/dropout-member-list`,
      },
      {
        title: "User Log Information",
        url: `${routePrefix}/user-log-information`,
      },
      {
        title: "Member Profile",
        url: `${routePrefix}/member-profile`,
      },
    ],
  },
  {
    title: "Regular Report",
    icon: FileChartColumn,
    items: [
      {
        title: "Collection Sheet Monthly (Closing)",
        url: `${routePrefix}/collection-sheet-monthly-closing`,
      },
      {
        title: "Collection Sheet Daily",
        url: `${routePrefix}/collection-sheet-daily`,
      },
      {
        title: "Collection Posted Report",
        url: `${routePrefix}/collection-posted-report`,
      },
      {
        title: "Sub-Ledger Report (Member Wise)",
        url: `${routePrefix}/sub-ledger-report-member-wise`,
      },
      {
        title: "Loan Overdue Advance Report (Daily)",
        url: `${routePrefix}/loan-overdue-advance-report-daily`,
      },
      {
        title: "Loan Payment Schedule",
        url: `${routePrefix}/loan-payment-schedule`,
      },
      {
        title: "Easy Loan (Seasonal) Collection Sheet",
        url: `${routePrefix}/easy-loan-seasonal-collection-sheet`,
      },
      {
        title: "MSP/LSP (DPS) Collection Sheet",
        url: `${routePrefix}/msp-lsp-dps-collection-sheet`,
      },
      {
        title: "Member Transfer Report",
        url: `${routePrefix}/member-transfer-report`,
      },
      {
        title: "MSP (DPS) Ledger Report",
        url: `${routePrefix}/msp-dps-ledger-report`,
      },
      {
        title: "Collection Sheet Daily 7 Days",
        url: `${routePrefix}/collection-sheet-daily-7-days`,
      },
      {
        title: "Field Officer Report",
        url: `${routePrefix}/field-officer-report`,
      },
      {
        title: "Field Officer Report Samity",
        url: `${routePrefix}/field-officer-report-samity`,
      },
      {
        title: "EIP Sub-Ledger Report",
        url: `${routePrefix}/eip-sub-ledger-report`,
      },
      {
        title: "Periodical Progress Report",
        url: `${routePrefix}/periodical-progress-report`,
      },
      {
        title: "Daily Monitoring Report",
        url: `${routePrefix}/daily-monitoring-report`,
      },
      {
        title: "Recoverable and Recovery FO",
        url: `${routePrefix}/recoverable-and-recovery-fo`,
      },
      {
        title: "Recoverable and Recovery Samity",
        url: `${routePrefix}/recoverable-and-recovery-samity`,
      },
      {
        title: "Collection Sheet Monthly Samity",
        url: `${routePrefix}/collection-sheet-monthly-samity`,
      },
    ],
  },
  {
    title: "Register Report",
    icon: FileChartColumn,
    items: [
      {
        title: "Admission Register",
        url: `${routePrefix}/admission-register`,
      },
      {
        title: "Balancing Register",
        url: `${routePrefix}/balancing-register`,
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
        title: "MSP (DPS) Balancing Register",
        url: `${routePrefix}/msp-dps-balancing-register`,
      },
      {
        title: "MSP (DPS) Collection Register",
        url: `${routePrefix}/msp-dps-collection-register`,
      },
      {
        title: "MSP (DPS) Settlement Register",
        url: `${routePrefix}/msp-dps-settlement-register`,
      },
      {
        title: "EIP Settlement Register",
        url: `${routePrefix}/eip-settlement-register`,
      },
      {
        title: "EIP Payment Register",
        url: `${routePrefix}/eip-payment-register`,
      },
      {
        title: "EIP Balancing Register",
        url: `${routePrefix}/eip-balancing-register`,
      },
      {
        title: "FDR Opening Register",
        url: `${routePrefix}/fdr-opening-register`,
      },
      {
        title: "FDR Balancing Register",
        url: `${routePrefix}/fdr-balancing-register`,
      },
      {
        title: "FDR Settlement Register",
        url: `${routePrefix}/fdr-settlement-register`,
      },
      {
        title: "Member Share Collection",
        url: `${routePrefix}/member-share-collection`,
      },
      {
        title: "Member Share Register",
        url: `${routePrefix}/member-share-register`,
      },
      {
        title: "Share Refund Register",
        url: `${routePrefix}/share-refund-register`,
      },
      {
        title: "EIP Profit Declare Register",
        url: `${routePrefix}/eip-profit-declare-register`,
      },
      {
        title: "Actual Loan Recoverable VS Recovery",
        url: `${routePrefix}/actual-loan-recoverable-vs-recovery`,
      },
      {
        title: "Due Register",
        url: `${routePrefix}/due-register`,
      },
      {
        title: "MSP Admission Register",
        url: `${routePrefix}/msp-admission-register`,
      },
      {
        title: "All Collection Report",
        url: `${routePrefix}/all-collection-report`,
      },
      {
        title: "All Payment Report",
        url: `${routePrefix}/all-payment-report`,
      },
    ],
  },
  {
    title: "FIS Report",
    icon: Landmark,
    items: [
      {
        title: "Chart of Account List",
        url: `${routePrefix}/chart-of-account-list`,
      },
      {
        title: "Income Statement",
        url: `${routePrefix}/income-statement`,
      },
      {
        title: "Receipt Payment Statement",
        url: `${routePrefix}/receipt-payment-statement`,
      },
      {
        title: "Daily Receipt Payment",
        url: `${routePrefix}/daily-receipt-payment`,
      },
      {
        title: "Daily Profit and Loss Account",
        url: `${routePrefix}/daily-profit-and-loss-account`,
      },
      {
        title: "Balance Sheet",
        url: `${routePrefix}/balance-sheet`,
      },
      {
        title: "Ledger Balance Account Head Wise",
        url: `${routePrefix}/ledger-balance-account-head-wise`,
      },
      {
        title: "Trial Balance",
        url: `${routePrefix}/trial-balance`,
      },
      {
        title: "View Voucher",
        url: `${routePrefix}/view-voucher`,
      },
      {
        title: "View Voucher List (Date Range)",
        url: `${routePrefix}/view-voucher-list-date-range`,
      },
    ],
  },
];

export const BRANCH_MANAGER_NAV_ROUTES: DashboardNavMenuItems = [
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
        url: `${routePrefix}/my-profile`,
      },
      {
        title: "Change Password",
        icon: LockKeyhole,
        url: `${routePrefix}/change-password`,
      },
    ],
  },
  {
    title: "Branch Management",
    items: [
      {
        title: "Employee Information",
        icon: Users,
        url: `${routePrefix}/employee-info`,
      },
      {
        title: "Designation Information",
        icon: BriefcaseBusiness,
        url: `${routePrefix}/designation-info`,
      },
      {
        title: "Department Information",
        icon: Network,
        url: `${routePrefix}/department-info`,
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
      {
        title: "Field Officer Change (All Samity)",
        icon: UserRoundCog,
        url: `${routePrefix}/field-officer-change`,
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
      {
        title: "Member Transfer",
        icon: ArrowRightLeft,
        url: `${routePrefix}/member-transfer`,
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
  {
    title: "Accounts Management",
    items: [
      {
        title: "Fiscal Year Setup",
        icon: CalendarRange,
        url: `${routePrefix}/fiscal-year-setup`,
      },
      {
        title: "Chart of Account",
        icon: Network,
        url: `${routePrefix}/chart-of-account`,
      },
      {
        title: "Voucher Entry",
        icon: FileEdit,
        url: `${routePrefix}/voucher-entry`,
      },
      {
        title: "Collection Auto Voucher",
        icon: Receipt,
        url: `${routePrefix}/collection-auto-voucher`,
      },
      {
        title: "Payment Auto Voucher",
        icon: Wallet,
        url: `${routePrefix}/payment-auto-voucher`,
      },
    ],
  },
];
