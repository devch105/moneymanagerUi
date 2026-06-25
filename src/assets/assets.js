import { Coins, FunnelPlus, LayoutPanelLeft, List, Wallet } from 'lucide-react';
import login_bg from './login_bg.jpg';
import logo from './logo.png';



import {
  
  ReceiptIndianRupee,
  BarChart3,
  FileSpreadsheet,
  Mail,
  BellRing,
  Search,
  ShieldCheck,
  LayoutDashboard,
  Tags,
  PieChart,
  BadgeIndianRupee,
} from "lucide-react";

export const FEATURES = [
  {
    title: "Income Tracking",
    description: "Track and organize all your income sources effortlessly.",
    icon: Wallet,
    color: "text-green-500",
  },
  {
    title: "Expense Tracking",
    description: "Monitor daily expenses and understand your spending habits.",
    icon: ReceiptIndianRupee,
    color: "text-red-500",
  },
  {
    title: "Dashboard Analytics",
    description: "Visualize income, expenses and financial trends with charts.",
    icon: LayoutDashboard,
    color: "text-blue-500",
  },
  
  {
    title: "Excel Reports",
    description: "Download detailed income and expense reports instantly.",
    icon: FileSpreadsheet,
    color: "text-emerald-500",
  },
  {
    title: "Email Reports",
    description: "Receive professional financial reports directly in your inbox.",
    icon: Mail,
    color: "text-cyan-500",
  },
  {
    title: "Smart Reminders",
    description: "Never miss recording your daily transactions with email reminders.",
    icon: BellRing,
    color: "text-yellow-500",
  },
  
];

export const assets = {
  logo,
  login_bg
};

export const SIDE_BAR_DATA = [
    {
      id:"01",
      label:"Dashboard",
      icon: LayoutPanelLeft,
      path:"/dashboard",
    },
    {
      id:"02",
      label:"Category",
      icon: List,
      path:"/category",
    },
    {
      id:"03",
      label:"Income",
      icon: Wallet,
      path:"/income",
    },
    {
      id:"04",
      label:"Expense",
      icon: Coins,
      path:"/expense",
    },
    {
      id:"05",
      label:"Filters",
      icon: FunnelPlus,
      path:"/filter",
    },
    
]

