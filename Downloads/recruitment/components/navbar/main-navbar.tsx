"use client";

import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import BudgetDialog from "./budget-dialog";
import Calendar from "./calendar-sheet";

const TopNavbar = () => {
  const [isBudgetDialogOpen, setIsBudgetDialogOpen] = useState(false);

  const menuList = [
    {
      name: "notifications",
      href: "/",
      icon: "/nav-assets/bell.png",
      onClick: null,
    },
    {
      name: "budgeting",
      href: "/",
      icon: "/nav-assets/calculator.png",
      onClick: () => setIsBudgetDialogOpen(true),
    },
    {
      name: "calender",
      href: "/",
      icon: "/nav-assets/calendar.png",
      onClick: null,
    },
    {
      name: "message",
      href: "/",
      icon: "/nav-assets/message-notif.png",
      onClick: null,
    },
    {
      name: "avatar",
      href: "/",
      icon: "/nav-assets/user-icon.png",
      onClick: null,
    },
  ];

  const budget = [
    {
      title: "Set up annual budgets by account category",
      desc: "Allocate funds across income and expense lines with full visibility.",
      icon: "/budget/setting-4.png",
    },
    {
      title: "Track actuals vs budget in real time",
      desc: "See how your community is performing against plan, month by month.",
      icon: "/budget/trend-up.png",
    },
    {
      title: "Adjust figures and forecast with ease",
      desc: "Edit amounts, apply percentage changes, or roll forward last year's data—all in one place.",
      icon: "/budget/align-bottom.png",
    },
  ];

  const handleCloseBudgetDialog = () => {
    setIsBudgetDialogOpen(false);
  };

  return (
    <nav className="bg-[#191919]">
      <div className="container flex items-center h-[80px] justify-between">
        <Link href={"/"} className="w-[153.23px] h-[26px]">
          <Image
            src="/nav-assets/logo.png"
            alt="logo"
            width={100}
            height={100}
          />
        </Link>
        <div className="flex items-center min-w-[265px] h-[40px]">
          {menuList.map((menu) => (
            <div key={menu.name} className="mx-4">
              {menu.onClick ? (
                <button
                  onClick={menu.onClick}
                  className="p-0 border-none bg-transparent cursor-pointer"
                >
                  <Image
                    src={menu.icon}
                    alt={menu.name}
                    width={100}
                    height={100}
                    className={"w-[32px] h-[32px]"}
                  />
                </button>
              ) : menu.name === "calender" ? (
                <Sheet>
                  <SheetTrigger asChild>
                    <button className="p-0 border-none bg-transparent cursor-pointer">
                      <Image
                        src={menu.icon}
                        alt={menu.name}
                        width={100}
                        height={100}
                        className={"w-[32px] h-[32px]"}
                      />
                    </button>
                  </SheetTrigger>
                  <SheetContent
                    side="right"
                    className="bg-transparent mt-20 p-0 sm:max-w-md"
                  >
                    <Calendar />
                  </SheetContent>
                </Sheet>
              ) : (
                <Link href={menu.href}>
                  <Image
                    src={menu.icon}
                    alt={menu.name}
                    width={100}
                    height={100}
                    className={"w-[32px] h-[32px]"}
                  />
                </Link>
              )}
            </div>
          ))}
        </div>
      </div>

      <BudgetDialog
        handleCloseBudgetDialog={handleCloseBudgetDialog}
        isBudgetDialogOpen={isBudgetDialogOpen}
        budget={budget}
      />
    </nav>
  );
};

export default TopNavbar;
