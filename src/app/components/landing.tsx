import React from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search } from "lucide-react";
import Link from "next/link";

export default function Landing() {
  return (
    <div className="min-h-screen bg-[#f4f8f5] w-full">
      {/* NAVBAR */}
      <nav className="w-full bg-[#e8eff7] py-4 px-10 flex justify-between items-center shadow-sm">
        <h1 className="text-2xl font-bold text-[#1a2d42]">
          Tabernacle<span className="text-[#4d6d8c]">Estate</span>
        </h1>

        <div className="flex items-center gap-2 w-1/3">
          <Input
            placeholder="Search..."
            className="bg-white shadow-sm border rounded-xl"
          />
          <Button className="rounded-xl px-3">
            <Search size={18} />
          </Button>
        </div>

        <div className="flex gap-6 text-[#1a2d42] font-medium">
          
          <a href="#">Home</a>
          <Link href="about">About</Link>
          <Link href="/signup"> Sign Up</Link>
        </div>
      </nav>

      {/* HERO SECTION */}
      <section className="px-20 mt-20 w-[90%]">
        <h1 className="text-[5rem] leading-tight font-bold text-[#1a2d42]">
          Find your next <span className="text-[#607b9b]">perfect</span>
          <br /> place with ease
        </h1>

        <p className="mt-4 text-[#708090] text-lg">
          Tabernacle Estate is the best place to find your next perfect place to live.
          <br /> We have a wide range of properties for you to choose from.
        </p>

        <a
          href="/signup"
          className="mt-6 inline-block text-[#0d2c89] font-semibold hover:underline"
        >
          Lets get started...
        </a>
      </section>
    </div>
  );
}
