import React from "react";
import { Link } from "react-router-dom";

export default function Hero() {
  return (
    <div className="relative bg-gradient-to-br from-emerald-50 via-slate-50 to-emerald-100/50 flex flex-col md:flex-row gap-16 px-8 md:px-16 py-24 min-h-[90vh] justify-center items-center overflow-hidden">
      {/* Decorative blobs */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-emerald-200/40 blur-3xl"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-emerald-300/30 blur-3xl"></div>

      <div className="flex-1 relative z-10">
        <div className="flex flex-col gap-8 items-center md:items-start">
          <div className="flex flex-col gap-6">
            <h1 className="text-5xl md:text-7xl lg:text-[80px] font-display font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-emerald-800 to-emerald-500 text-center md:text-left leading-tight">
              Fundraising for the people and cause you care
            </h1>
            <p className="text-xl text-slate-600 text-center md:text-left max-w-2xl leading-relaxed">
              We provide a trusted donation channel for people worldwide to
              support communities, individuals, and organizers in need.
            </p>
          </div>
          <div className="flex flex-row gap-6 mt-4">
            <Link to="/campaigns">
              <button className="bg-emerald-600 px-8 py-4 rounded-full text-white text-[17px] font-medium shadow-lg shadow-emerald-200 hover:shadow-xl hover:shadow-emerald-300 hover:-translate-y-1 hover:bg-emerald-700 transition-all active:scale-95">
                Get Started
              </button>
            </Link>
            <Link to="/about">
              <button
                className="bg-white border-2 border-slate-200 px-8 py-4 rounded-full text-slate-700 text-[17px] font-medium hover:border-emerald-200 hover:bg-emerald-50 hover:-translate-y-1 transition-all active:scale-95"
              >
                Learn More
              </button>
            </Link>
          </div>
        </div>
      </div>
      <div className="flex-1 relative z-10 flex justify-center mt-10 md:mt-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[110%] bg-gradient-to-r from-emerald-300 to-emerald-100 rounded-full blur-3xl opacity-40 -z-10"></div>
        <img
          src="https://www.canadahelps.org/media/Fundraising-1.png"
          alt="Heroes-img"
          className="rounded-2xl shadow-2xl hover:-translate-y-2 transition-transform duration-500 w-full max-w-md md:max-w-xl object-cover border-4 border-white"
        />
      </div>
    </div>
  );
}
