import React, { useEffect, useState } from "react";
import axios from "axios";
import { HandCoins } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

export default function Campaigns() {
  const [campaigns, setCampaigns] = useState([]);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const getCampaigns = async () => {
    try {
      setLoading(true);
      const res = await axios.get(
        "https://fundbux-backend.onrender.com/api/campaign/getCampaigns"
      );
      const data = await res.data;
      if (data) {
        setLoading(false);
        setCampaigns(data.campaigns);
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getCampaigns();
  }, []);
  // console.log(campaigns);

  if (loading) {
    return (
      <>
        <div className="flex justify-center item-center min-h-screen m-20">
          <h1 className="text-xl font-semibold">
            Data is loading from the server. the server is deployed on Render
            free version. It might take 50 secs for activation & loading of
            components. <span className="text-green-600">Loading...</span>
          </h1>
        </div>
      </>
    );
  }

  return (
    <div className="mt-5">
      <div className="my-10 md:mx-36 mx-8 flex flex-col gap-10 ">
        <h1 className="text-3xl font-bold text-center">
          Explore Our Campaigns
        </h1>
        <p className="text-lg text-gray-500">
          Welcome to the heart of{" "}
          <span className="text-emerald-700 font-bold">FundSpark</span>, where
          you'll find a diverse range of campaigns created by individuals and
          organizations dedicated to making a difference. Whether you're looking
          to support medical expenses, educational projects, community
          initiatives, or other causes, there's a campaign here that needs your
          help.
        </p>
      </div>
      <div className="flex flex-row flex-wrap justify-center  m-20 gap-4 gap-y-14">
        {campaigns &&
          campaigns.map((c) => (
            <>
              <Link to={`/campaign/${c.id}`} key={c.id} state={{ campaign: c }}>
                <div
                  className="w-80 bg-white shadow-md hover:shadow-2xl flex flex-col rounded-2xl overflow-hidden hover:-translate-y-2 transition-all duration-300 group cursor-pointer border border-slate-100"
                  onClick={() =>
                    navigate(`/campaign/${c.id}`, { state: { campaign: c } })
                  }
                >
                  <div className="relative overflow-hidden h-48">
                    <img 
                      src={c.image} 
                      alt={c.title} 
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </div>
                  <div className="p-5 flex flex-col gap-4 flex-1 justify-between bg-white">
                    <h1 className="text-xl font-display font-bold text-slate-800 line-clamp-2">{c.title}</h1>
                    
                    {/* Progress bar placeholder */}
                    <div className="w-full bg-slate-100 rounded-full h-2.5 mt-2">
                      <div className="bg-emerald-500 h-2.5 rounded-full" style={{ width: '45%' }}></div>
                    </div>
                    
                    <div className="flex items-center justify-between mt-2">
                      <div className="flex flex-col">
                        <span className="text-xs text-slate-500 font-semibold uppercase tracking-wider">Raised</span>
                        <h2 className="text-emerald-700 font-bold text-lg">
                          -- 
                        </h2>
                      </div>
                      <button
                        className="flex items-center gap-2 bg-emerald-600 text-white px-5 py-2.5 rounded-full hover:bg-emerald-700 hover:shadow-md hover:shadow-emerald-200 transition-all active:scale-95 text-sm font-medium"
                      >
                        <HandCoins size={18} />
                        Donate
                      </button>
                    </div>
                  </div>
                </div>
              </Link>
            </>
          ))}
      </div>
    </div>
  );
}
