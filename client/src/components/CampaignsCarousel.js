import React, { useEffect, useState } from "react";
import items from "../data/data.json";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { User } from "lucide-react";
import axios from "axios";

export default function CampaignsCarousel() {
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 3,
    responsive: [
      {
        breakpoint: 1024, // Screen width of 1024px or less
        settings: {
          slidesToShow: 2,
          slidesToScroll: 2,
        },
      },
      {
        breakpoint: 600, // Screen width of 600px or less
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  };
  const data = items.carousel;
  const [campaigns, setCampaigns] = useState([]);

  const getCampaigns = async () => {
    try {
      const res = await axios.get(
        "https://fundbux-backend.onrender.com/api/campaign/getCampaigns"
      );
      const data = await res.data;
      setCampaigns(data.campaigns);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getCampaigns();
  }, []);
  // console.log(campaigns);

  // Use campaigns from backend if available, otherwise use local data
  const displayData = campaigns && campaigns.length > 0 ? campaigns : data;

  return (
    <div className="bg-slate-50">
      <div className="py-24">
        <div className="flex flex-col gap-4 items-center">
          <span className="text-emerald-600 font-bold tracking-wider uppercase text-sm bg-emerald-100 px-4 py-1 rounded-full">Active Campaigns</span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl text-slate-800 font-display font-bold text-center">
            Your Donation Matters
          </h1>
          <p className="text-lg text-slate-500 text-center max-w-2xl mt-2">
            These campaigns need your help to achieve their goals. Every contribution makes a significant impact.
          </p>
        </div>
        {/* carousel */}
        <div className="mt-16 px-8 md:px-20 max-w-7xl mx-auto">
          <div className="">
            <Slider {...settings}>
              {displayData.map((d) => (
                <div key={d.id} className="p-3">
                  <div className="bg-white shadow-md hover:shadow-2xl flex flex-col rounded-2xl overflow-hidden hover:-translate-y-2 transition-all duration-300 group cursor-pointer border border-slate-100 h-full">
                    <div className="relative overflow-hidden h-52">
                      <img
                        src={d.image}
                        alt="img"
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    </div>
                    <div className="p-6 flex flex-col gap-4 flex-1 justify-between bg-white">
                      <div className="flex flex-col gap-2">
                        <h1 className="text-xl font-display font-bold text-slate-800 line-clamp-2">{d.title}</h1>
                        <p className="text-slate-600 line-clamp-3 text-sm leading-relaxed">{d.description}</p>
                      </div>
                      
                      <div className="mt-auto pt-4">
                        <div className="w-full bg-slate-100 rounded-full h-2.5 mb-4">
                          <div className="bg-emerald-500 h-2.5 rounded-full" style={{ width: '60%' }}></div>
                        </div>

                        <div className="flex flex-row justify-between items-center">
                          <div className="flex flex-col">
                             <span className="text-xs text-slate-500 font-semibold uppercase tracking-wider">Raised</span>
                             <h2 className="text-emerald-700 font-bold text-lg">
                               {d.funds ? d.funds : '--'}
                             </h2>
                          </div>
                          <div className="flex items-center gap-1.5 text-slate-500 bg-slate-50 px-3 py-1.5 rounded-lg border border-slate-100">
                            <User size={16} />
                            <span className="text-sm font-medium">Support</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </Slider>
          </div>
        </div>
      </div>
    </div>
  );
}
