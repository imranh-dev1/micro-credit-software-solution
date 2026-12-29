import { SidebarItems } from "@/types";
import { DashboardNavMenuItems } from "@/types/dashboard-nav.types";
import {
  ArrowLeftRight,
  ArrowRightLeft,
  Banknote,
  Blocks,
  BookOpen,
  BriefcaseBusiness,
  Building2,
  Calculator,
  CalendarCheck,
  CalendarClock,
  CalendarDays,
  CalendarRange,
  CalendarSync,
  ChartNoAxesCombined,
  ClipboardList,
  Coins,
  FileCheck,
  FileCog,
  FileEdit,
  FilePlus,
  FileText,
  FolderKanban,
  HandCoins,
  Landmark,
  LayoutDashboard,
  LockKeyhole,
  Network,
  Percent,
  PiggyBank,
  Receipt,
  ReceiptText,
  RefreshCw,
  RotateCcw,
  Settings2,
  ShieldCheck,
  Undo2,
  UserPlus,
  UserRound,
  UserRoundCog,
  UserRoundPen,
  Users,
  UsersRound,
  Wallet,
  Workflow,
} from "lucide-react";

const routePrefix = "/dashboard/admin";

export const ADMIN_ROUTES: SidebarItems = [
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
    title: "Mra Report",
    icon: ShieldCheck,
    isActive: true,
    items: [
      {
        title: "Loan Loss Provision",
        url: `${routePrefix}/loan-loss-provision`,
      },
      {
        title: "Starred",
        url: "#",
      },
      {
        title: "Settings",
        url: "#",
      },
    ],
  },
  {
    title: "Basic Report",
    icon: Users,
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
      {
        title: "View Samity List All",
        url: `${routePrefix}/view-samity-list-all`,
      },
    ],
  },
  {
    title: "Regular Report",
    icon: ChartNoAxesCombined,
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
        title: "Field Officer Report Samity New",
        url: `${routePrefix}/field-officer-report-samity-new`,
      },
      {
        title: "Field Officer Report Branch New",
        url: `${routePrefix}/field-officer-report-branch-new`,
      },
      {
        title: "EIP Sub-Ledger Report",
        url: `${routePrefix}/eip-sub-ledger-report`,
      },
      {
        title: "Field Officer Report New Branchwise",
        url: `${routePrefix}/field-officer-report-new-branchwise`,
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
      {
        title: "Field Officer Report New",
        url: `${routePrefix}/field-officer-report-new`,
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
        title: "Balancing Register New",
        url: `${routePrefix}/balancing-register-new`,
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
        title: "Loan Overdue Register New",
        url: `${routePrefix}/loan-overdue-register-new`,
      },
      {
        title: "Current Loan Due Register New",
        url: `${routePrefix}/current-loan-due-register-new`,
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
        title: "Overdue Register ALL",
        url: `${routePrefix}/overdue-register-all`,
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
        title: "Due Register ALL",
        url: `${routePrefix}/due-register-all`,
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
      {
        title: "Balancing Register Somobay",
        url: `${routePrefix}/balancing-register-somobay`,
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
      {
        title: "Balance Sheet New",
        url: `${routePrefix}/balance-sheet-new`,
      },
    ],
  },
];

export const ADMIN_NAV_ROUTES: DashboardNavMenuItems = [
  { title: "Home", url: routePrefix },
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
    title: "System Operations",
    items: [
      {
        title: "Post Back Information",
        icon: FileText,
        url: `${routePrefix}/post-back-info`,
      },
      {
        title: "MIS Day Close",
        icon: CalendarCheck,
        url: `${routePrefix}/mis-day-close`,
      },
      {
        title: "Process Rollback",
        icon: RotateCcw,
        url: `${routePrefix}/process-rollback`,
      },
    ],
  },
  {
    title: "Organization Setup",
    items: [
      {
        title: "Company Information",
        icon: Building2,
        url: `${routePrefix}/company-info`,
      },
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
      {
        title: "Occupation Information",
        icon: UserRound,
        url: `${routePrefix}/occupation-info`,
      },
      {
        title: "Loan Purpose Information",
        icon: HandCoins,
        url: `${routePrefix}/loan-purpose-info`,
      },
      {
        title: "Project Information",
        icon: FolderKanban,
        url: `${routePrefix}/project-info`,
      },
      {
        title: "Component Information",
        icon: Blocks,
        url: `${routePrefix}/component-info`,
      },
      {
        title: "Holiday Setup",
        icon: CalendarDays,
        url: `${routePrefix}/holiday-setup`,
      },
    ],
  },
  {
    title: "Business Operations",
    items: [
      {
        title: "Business Policy",
        icon: FileCog,
        url: `${routePrefix}/business-policy`,
      },
      {
        title: "Weekend Setup",
        icon: CalendarDays,
        url: `${routePrefix}/weekend-setup`,
      },
      {
        title: "DOFA Setup",
        icon: Settings2,
        url: `${routePrefix}/dofa-setup`,
      },
      {
        title: "Holiday Declaration",
        icon: CalendarCheck,
        url: `${routePrefix}/holiday-declaration`,
      },
      {
        title: "Loan Schedule Policy",
        icon: CalendarClock,
        url: `${routePrefix}/loan-schedule-policy`,
      },
      {
        title: "Interest Calculator",
        icon: Calculator,
        url: `${routePrefix}/interest-calculator`,
      },
      {
        title: "Loan Amortization Schedule",
        icon: ChartNoAxesCombined,
        url: `${routePrefix}/loan-amortization-schedule`,
      },
      {
        title: "Member Collection Edit",
        icon: Receipt,
        url: `${routePrefix}/member-collection-edit`,
      },
      {
        title: "Loan Ledger Edit",
        icon: BookOpen,
        url: `${routePrefix}/loan-ledger-edit`,
      },
      {
        title: "Loan Schedule Correction Auto",
        icon: RefreshCw,
        url: `${routePrefix}/loan-schedule-correction-auto`,
      },
      {
        title: "Member Data Update",
        icon: UserRoundPen,
        url: `${routePrefix}/member-data-update`,
      },
      {
        title: "MSS Collection Rollback",
        icon: Undo2,
        url: `${routePrefix}/mss-collection-rollback`,
      },
      {
        title: "Monthly Sheet Close",
        icon: FileCheck,
        url: `${routePrefix}/monthly-sheet-close`,
      },
      {
        title: "Savings Ledger Correction",
        icon: Wallet,
        url: `${routePrefix}/savings-ledger-correction`,
      },
      {
        title: "Auto Voucher Configuration",
        icon: ReceiptText,
        url: `${routePrefix}/auto-voucher-configuration`,
      },
      {
        title: "Samity Basic Data Update",
        icon: Users,
        url: `${routePrefix}/samity-basic-data-update`,
      },
      {
        title: "Loan Schedule Correction New Auto",
        icon: CalendarSync,
        url: `${routePrefix}/loan-schedule-correction-new-auto`,
      },
      {
        title: "Max Transaction Info",
        icon: ArrowLeftRight,
        url: `${routePrefix}/max-transaction-info`,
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
      {
        title: "Member Transfer",
        icon: ArrowRightLeft,
        url: `${routePrefix}/member-transfer`,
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
        title: "MSP or FDR Opening",
        icon: PiggyBank,
        url: `${routePrefix}/msp-fdr-opening`,
      },
      {
        title: "MSP Collection",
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
