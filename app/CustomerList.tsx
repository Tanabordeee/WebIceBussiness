"use client";
import axios from "axios";
import { useEffect, useState } from "react";

interface Customer {
  url: string;
  alt_description: string;
}

// Renders nothing until customers load, so the page never shows an empty or "Loading" block.
export default function CustomerList() {
  const [customers, setCustomers] = useState<Customer[]>([]);

  useEffect(() => {
    axios
      .get(`${process.env.NEXT_PUBLIC_API_URL}/product`)
      .then((res) => res.data?.customer && setCustomers(res.data.customer))
      .catch((err) => console.error(err));
  }, []);

  if (customers.length === 0) return null;

  const loop = [...customers, ...customers];

  return (
    <section className="mx-auto mt-20 w-full max-w-6xl px-4" aria-labelledby="customers-h">
      <h2 id="customers-h" className="mb-6 text-2xl font-bold">ลูกค้าที่ไว้ใจร้านโก๋น้ำแข็ง</h2>
      <div className="relative overflow-hidden">
        <div className="pointer-events-none absolute left-0 top-0 z-10 h-full w-16 bg-gradient-to-r from-white to-transparent" />
        <div className="pointer-events-none absolute right-0 top-0 z-10 h-full w-16 bg-gradient-to-l from-white to-transparent" />
        <div className="animate-scroll flex w-max gap-4">
          {loop.map((item, i) => (
            <div key={`${item.alt_description}-${i}`} className="h-[150px] w-[220px] shrink-0 overflow-hidden rounded-xl border border-line bg-white">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={item.url} alt={item.alt_description} className="h-full w-full object-cover" loading="lazy" width={220} height={150} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
