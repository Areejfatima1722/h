"use client";
import { useState } from "react";

type PageType = "home" | "services" | "pets" | "appointments" | "contact";

export default function Page(){
  const [page,setPage]=useState<PageType>("home");

  const img: Record<PageType,string>={
    home:"https://images.unsplash.com/photo-1517849845537-4d257902454a",
    services:"https://images.unsplash.com/photo-1558788353-f76d92427f16",
    pets:"https://images.unsplash.com/photo-1543852786-1cf6624b9987",
    appointments:"https://images.unsplash.com/photo-1580281657527-47f249e8f4df",
    contact:"https://images.unsplash.com/photo-1517245386807-bb43f82c33c4"
  };

  return(
    <div className="min-h-screen flex flex-col bg-green-100">
      <nav className="flex justify-between p-4 bg-green-700 text-white">
        <h1>Pet Care</h1>
        <div className="flex gap-6">
          {(["home","services","pets","appointments","contact"] as PageType[]).map(p=>(
            <button key={p} onClick={()=>setPage(p)}>{p}</button>
          ))}
        </div>
      </nav>

      <div className="flex-1 p-6">
        <img src={img[page]} className="rounded"/>
      </div>

      <footer className="text-center p-4 bg-green-700 text-white mt-auto">© 2026</footer>
    </div>
  );
}