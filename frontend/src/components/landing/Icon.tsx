import {
  Activity,
  BarChart3,
  Banknote,
  Building2,
  Calculator,
  CalendarDays,
  ClipboardList,
  Clock3,
  Code2,
  Coins,
  Community,
  Database,
  Eye,
  FileChartColumn,
  FilePlus2,
  FolderOpen,
  Gauge,
  GitBranch,
  Globe2,
  Handshake,
  HeartHandshake,
  History,
  Landmark,
  Layers3,
  LayoutDashboard,
  ListChecks,
  LockKeyhole,
  Percent,
  RotateCcw,
  Server,
  ShieldCheck,
  Sparkles,
  UserCheck,
  Users,
  Wallet,
  Zap,
  type LucideIcon,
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
  community: Community,
  layers: Layers3,
  zap: Zap,
  eye: Eye,
  folder: FolderOpen,
  gauge: Gauge,
  sparkles: Sparkles,
  lock: LockKeyhole,
  code: Code2,
  database: Database,
  server: Server,
  globe: Globe2,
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
