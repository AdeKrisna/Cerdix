"use client";

import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import {
  BarChart3,
  Database,
  Lightbulb,
  CreditCard,
  Settings,
  LogOut,
  Menu,
  ChevronLeft,
  User,
  Bell,
  Search,
} from "lucide-react";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(true);
  const [isChecking, setIsChecking] = useState(true);
  const [user, setUser] = useState<{ name: string; email: string } | null>(
    null
  );

  const router = useRouter();
  const pathname = usePathname();

  /* ================= AUTH CHECK ================= */
  useEffect(() => {
    const loggedIn = localStorage.getItem("cerdix_logged_in");
    const storedUser = localStorage.getItem("cerdix_user");

    if (!loggedIn) {
      router.replace("/login");
      return;
    }

    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }

    setIsChecking(false);
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem("cerdix_logged_in");
    localStorage.removeItem("cerdix_user");
    router.push("/login");
  };

  if (isChecking) return null;

  /* ================= MENU ================= */
  const menuItems = [
    { name: "Overview", href: "/dashboard", icon: BarChart3 },
    { name: "Datasets", href: "/dashboard/dataset", icon: Database },
    { name: "Insights", href: "/dashboard/insights", icon: Lightbulb },
    { name: "Billing", href: "/dashboard/billing", icon: CreditCard },
    { name: "Settings", href: "/dashboard/settings", icon: Settings },
  ];

  const isMenuActive = (href: string) => {
    if (href === "/dashboard") return pathname === href;
    return pathname.startsWith(href);
  };

  return (
    <div className="flex min-h-screen bg-slate-50 font-sans">
      {/* ================= SIDEBAR ================= */}
      <aside
        className={`bg-slate-900 text-slate-300 fixed h-full z-50 transition-all duration-300 shadow-2xl ${
          open ? "w-64" : "w-20"
        }`}
      >
        {/* Logo */}
        <div className="p-6 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 overflow-hidden">
            <div className="min-w-[40px] h-10 relative">
              <Image
                src="/logocerdix.png"
                alt="Cerdix Logo"
                fill
                className="object-contain"
              />
            </div>

            {open && (
              <span className="text-xl font-black text-white tracking-tight">
                Cerd<span className="text-blue-400">Ix</span>
              </span>
            )}
          </Link>
        </div>

        {/* Navigation */}
        <nav className="px-3 space-y-1 mt-4">
          {menuItems.map((item) => {
            const isActive = isMenuActive(item.href);

            return (
              <Link
                key={item.name}
                href={item.href}
                className={`flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-200 group ${
                  isActive
                    ? "bg-blue-600 text-white shadow-lg shadow-blue-900/40"
                    : "hover:bg-slate-800 hover:text-white"
                }`}
              >
                <item.icon
                  size={22}
                  className={
                    isActive
                      ? "text-white"
                      : "text-slate-400 group-hover:text-blue-400"
                  }
                />

                {open && (
                  <span className="font-semibold text-sm">
                    {item.name}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        {/* Bottom Section */}
        <div className="absolute bottom-6 w-full px-3 space-y-2">
          {/* Toggle */}
          <button
            onClick={() => setOpen(!open)}
            className="flex items-center gap-4 w-full px-4 py-3 rounded-xl hover:bg-slate-800 transition"
          >
            {open ? <ChevronLeft size={22} /> : <Menu size={22} />}
            {open && (
              <span className="text-sm font-medium text-slate-400">
                Minimize Menu
              </span>
            )}
          </button>

          {/* Logout */}
          <button
            onClick={handleLogout}
            className="flex items-center gap-4 w-full px-4 py-3 rounded-xl text-red-400 hover:bg-red-500/10 hover:text-red-300 transition"
          >
            <LogOut size={22} />
            {open && (
              <span className="text-sm font-bold">
                Sign Out
              </span>
            )}
          </button>
        </div>
      </aside>

      {/* ================= MAIN ================= */}
      <div
        className={`flex-1 flex flex-col transition-all duration-300 ${
          open ? "ml-64" : "ml-20"
        }`}
      >
        {/* Top Bar */}
        <header className="h-20 bg-white border-b border-slate-200 sticky top-0 z-40 px-8 flex justify-between items-center">
          {/* Search */}
          <div className="flex items-center gap-3 bg-slate-100 px-4 py-2 rounded-2xl w-96">
            <Search size={18} className="text-slate-400" />
            <input
              type="text"
              placeholder="Search datasets or reports..."
              className="bg-transparent outline-none text-sm font-medium w-full text-slate-600"
            />
          </div>

          {/* Right Section */}
          <div className="flex items-center gap-6">
            {/* Notification */}
            <button className="relative text-slate-400 hover:text-blue-600 transition">
              <Bell size={22} />
              <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
            </button>

            <div className="h-8 w-[1px] bg-slate-200"></div>

            {/* User */}
            <div className="flex items-center gap-3 cursor-pointer group">
              <div className="text-right">
                <p className="text-sm font-bold text-slate-900">
                  {user?.name || "User"}
                </p>
                <p className="text-[10px] font-semibold text-blue-600 uppercase tracking-wider">
                  Owner / Admin
                </p>
              </div>

              <div className="w-10 h-10 rounded-xl bg-blue-100 flex items-center justify-center text-blue-600 font-bold border border-blue-200 group-hover:bg-blue-600 group-hover:text-white transition">
                {user?.name?.charAt(0) ?? <User size={20} />}
              </div>
            </div>
          </div>
        </header>

        {/* Content */}
        <main className="p-8">
          <div className="max-w-7xl mx-auto">{children}</div>
        </main>
      </div>
    </div>
  );
}
