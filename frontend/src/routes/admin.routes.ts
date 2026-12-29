import {
  ChartNoAxesCombined,
  ClipboardList,
  Landmark,
  LayoutDashboard,
  ShieldCheck,
  Users,
} from "lucide-react";

const routePrefix = "/dashboard/admin";

export const ADMIN_ROUTES = [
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
