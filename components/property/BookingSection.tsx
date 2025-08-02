"use client"; // if using Next.js 13+ app router; omit if pages router

import { useState, useEffect } from "react";
import { differenceInCalendarDays, parseISO } from "date-fns";

interface BookingSectionProps {
  price: number;
}

const BookingSection: React.FC<BookingSectionProps> = ({ price }) => {
  const todayStr = new Date().toISOString().slice(0, 10);
  const [checkIn, setCheckIn] = useState<string>(todayStr);
  const [checkOut, setCheckOut] = useState<string>(() => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().slice(0, 10);
  });
  const [nights, setNights] = useState<number>(1);
  const [total, setTotal] = useState<number>(price);

  useEffect(() => {
    try {
      const inDate = parseISO(checkIn);
      const outDate = parseISO(checkOut);
      const diff = differenceInCalendarDays(outDate, inDate);
      setNights(diff > 0 ? diff : 0);
    } catch {
      setNights(0);
    }
  }, [checkIn, checkOut]);

  useEffect(() => {
    setTotal(nights * price);
  }, [nights, price]);

  const handleReserve = () => {
    if (nights <= 0) {
      alert("Please select valid check-in and check-out dates.");
      return;
    }
    // Placeholder: integrate reservation logic
    alert(`Reserved for ${nights} night(s), total $${total.toFixed(2)}`);
  };

  return (
    <div className="bg-white p-6 shadow-md rounded-lg w-full max-w-md">
      <h3 className="text-xl font-semibold">${price.toFixed(2)}/night</h3>
      <div className="mt-4 grid grid-cols-1 gap-4">
        <div>
          <label className="block font-medium">Check-in</label>
          <input
            type="date"
            className="border p-2 w-full mt-1 rounded"
            value={checkIn}
            min={todayStr}
            onChange={(e) => setCheckIn(e.target.value)}
          />
        </div>
        <div>
          <label className="block font-medium">Check-out</label>
          <input
            type="date"
            className="border p-2 w-full mt-1 rounded"
            value={checkOut}
            min={checkIn}
            onChange={(e) => setCheckOut(e.target.value)}
          />
        </div>
      </div>

      <div className="mt-4 border-t pt-4">
        <p>
          <span className="font-medium">Nights:</span> {nights}
        </p>
        <p className="mt-1">
          <span className="font-medium">Total payment:</span>{" "}
          <strong>${total.toFixed(2)}</strong>
        </p>
      </div>

      <button
        className="mt-6 w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-md font-semibold disabled:opacity-50"
        onClick={handleReserve}
        disabled={nights <= 0}
      >
        Reserve now
      </button>
    </div>
  );
};

export default BookingSection;