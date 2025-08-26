"use client";

import { Button } from "@/components/ui/button";
import { ArrowLeft, ChevronLeft, ChevronRight, X } from "lucide-react";
import { useState } from "react";

const DAYS = ["SUN", "MON", "TUE", "WED", "THURS", "FRI", "SAT"];
const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

export default function Calendar() {
  const [currentDate, setCurrentDate] = useState(new Date(2023, 10, 16)); // November 2023, 16th selected
  const [selectedDate, setSelectedDate] = useState(16);

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const firstDayOfMonth = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const daysInPrevMonth = new Date(year, month, 0).getDate();

  const calendarDays = [];

  for (let i = firstDayOfMonth - 1; i >= 0; i--) {
    calendarDays.push({
      day: daysInPrevMonth - i,
      isCurrentMonth: false,
      isNextMonth: false,
      isPrevMonth: true,
    });
  }

  for (let day = 1; day <= daysInMonth; day++) {
    calendarDays.push({
      day,
      isCurrentMonth: true,
      isNextMonth: false,
      isPrevMonth: false,
    });
  }

  const remainingCells = 42 - calendarDays.length; // 6 rows × 7 days
  for (let day = 1; day <= remainingCells; day++) {
    calendarDays.push({
      day,
      isCurrentMonth: false,
      isNextMonth: true,
      isPrevMonth: false,
    });
  }

  const navigateMonth = (direction: "prev" | "next") => {
    setCurrentDate((prev) => {
      const newDate = new Date(prev);
      if (direction === "prev") {
        newDate.setMonth(prev.getMonth() - 1);
      } else {
        newDate.setMonth(prev.getMonth() + 1);
      }
      return newDate;
    });
  };

  return (
    <div className="w-full h-screen bg-[#191919] text-white rounded-lg overflow-hidden">
      <div className="flex items-center justify-between p-4 border-b border-gray-800">
        <div className="flex items-center gap-3">
          <Button
            variant="ghost"
            size="icon"
            className="h-6 w-6 text-white hover:bg-gray-800"
          >
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <h1 className="text-lg font-medium">Calendar</h1>
        </div>
        <Button
          variant="ghost"
          size="icon"
          className="h-6 w-6 text-white hover:bg-gray-800"
        >
          <X className="h-4 w-4" />
        </Button>
      </div>

      <div className="flex items-center justify-between p-4">
        <Button
          variant="ghost"
          size="icon"
          className="h-8 w-8 text-white hover:bg-gray-800"
          onClick={() => navigateMonth("prev")}
        >
          <ChevronLeft className="h-4 w-4" />
        </Button>
        <h2 className="text-lg font-medium">
          {MONTHS[month]} {year}
        </h2>
        <Button
          variant="ghost"
          size="icon"
          className="h-8 w-8 text-white hover:bg-gray-800"
          onClick={() => navigateMonth("next")}
        >
          <ChevronRight className="h-4 w-4" />
        </Button>
      </div>

      <div className="px-4 pb-4">
        <div className="grid grid-cols-7 gap-1 mb-2">
          {DAYS.map((day) => (
            <div
              key={day}
              className="text-center text-xs text-gray-400 py-2 font-medium"
            >
              {day}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-7 gap-1">
          {calendarDays.map((dateObj, index) => {
            const isSelected =
              dateObj.isCurrentMonth && dateObj.day === selectedDate;
            const isDecember =
              !dateObj.isCurrentMonth && dateObj.isNextMonth && month === 10; // November

            return (
              <button
                key={index}
                onClick={() => {
                  if (dateObj.isCurrentMonth) {
                    setSelectedDate(dateObj.day);
                  }
                }}
                className={`
                  relative h-10 w-10 text-sm rounded-full flex items-center justify-center transition-colors
                  ${
                    dateObj.isCurrentMonth
                      ? "text-white hover:bg-gray-800"
                      : "text-gray-600"
                  }
                  ${
                    isSelected ? "bg-blue-600 text-white hover:bg-blue-700" : ""
                  }
                `}
              >
                {dateObj.day}
                {isDecember && dateObj.day === 1 && (
                  <span className="absolute -bottom-1 text-xs text-gray-500">
                    DEC 1
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
