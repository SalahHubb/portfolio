import React from "react";
import profileImage from "../assets/profile_img.svg";

const Home = () => {
  return (
    <div className="mt-8 flex flex-col items-center gap-4 h-full">
      <img src={profileImage} alt="" className="w-32 h-32 rounded-full mt-10" />
      <h1 className="text-7xl font-bold text-center">
        {" "}
        <span className="font-semibold bg-linear-[270deg,#DF8908_10%,#B415FF_100%] bg-clip-text text-transparent">
          Salahadin Kadi
        </span>{" "}
        <br /> Full Stack Developer
      </h1>
      <p className="text-2xl text-center leading-8">
        I am a fullstack developer from California, USA with 10 years of
        experience in multiple companies like Apple and Tesla
      </p>
      <div className="flex gap-12 items-center mb-10 font-medium text-2xl text-center">
        <button className="py-4 px-6 bg-linear-[264deg,#DF8908_-5%,#B415FF_106%] cursor-pointer rounded-2xl hover:border-white hover:outline-2">
          Contact with me
        </button>
        <button className="cursor-pointer py-3.5 px-6 border-2 border-[#FFF] rounded-2xl hover:border-[#B415FF]">
          My resume
        </button>
      </div>
    </div>
  );
};

export default Home;
