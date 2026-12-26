import {
  Activity,
  Banknote,
  BarChart3,
  Building2,
  Calculator,
  CalendarDays,
  ClipboardList,
  Clock3,
  Code2,
  Coins,
  Eye,
  FileChartColumn,
  FilePlus2,
  FolderOpen,
  Gauge,
  GitBranch,
  Handshake,
  HeartHandshake,
  History,
  Landmark,
  Layers3,
  LayoutDashboard,
  ListChecks,
  type LucideIcon,
  Percent,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  UserCheck,
  Users,
  UsersRound,
  Wallet,
  Zap,
} from "lucide-react";
import type { IconKey } from "./landing-data";

const ICONS: Record<IconKey, LucideIcon> = {
  clipboard: ClipboardList,
  calendar: CalendarDays,
  users: Users,
  fileChart: FileChartColumn,
  calculator: Calculator,
  activity: Activity,
  building: Building2,
  clock: Clock3,
  userCheck: UserCheck,
  filePlus: FilePlus2,
  banknote: Banknote,
  listChecks: ListChecks,
  wallet: Wallet,
  percent: Percent,
  rotateCcw: RotateCcw,
  gitBranch: GitBranch,
  shieldCheck: ShieldCheck,
  barChart: BarChart3,
  layoutDashboard: LayoutDashboard,
  history: History,
  heartHandshake: HeartHandshake,
  landmark: Landmark,
  handshake: Handshake,
  coins: Coins,
  community: UsersRound,
  layers: Layers3,
  zap: Zap,
  eye: Eye,
  folder: FolderOpen,
  gauge: Gauge,
  sparkles: Sparkles,
  code: Code2,
};

export function Icon({
  name,
  className = "h-5 w-5",
  strokeWidth = 1.75,
}: {
  name: IconKey;
  className?: string;
  strokeWidth?: number;
}) {
  const Component = ICONS[name];
  return (
    <Component
      className={className}
      strokeWidth={strokeWidth}
      aria-hidden="true"
    />
  );
}
