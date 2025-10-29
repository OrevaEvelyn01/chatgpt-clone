"use client";

import Image from "next/image";
import { RiOpenaiFill } from "react-icons/ri";
import { BsLayoutSidebar } from "react-icons/bs";
import { FaRegPenToSquare } from "react-icons/fa6";
import { IoImagesOutline } from "react-icons/io5";
import { IoSearchOutline } from "react-icons/io5";
import { FaRegCirclePlay } from "react-icons/fa6";
import { PiCirclesFour } from "react-icons/pi";
import { BsFolderPlus } from "react-icons/bs";
import { FcGlobe } from "react-icons/fc";
import { FaChevronDown } from "react-icons/fa6";
import { FaPlus } from "react-icons/fa6";
import { FaMicrophone } from "react-icons/fa";
import { BsSoundwave } from "react-icons/bs";
import ChatArea from "@/components/Chatarea";

export default function Home() {

  
  return (
    <main className=" grid grid-cols-5">
      {/* left side */}
      <section className="bg-[#0c0c2c]  min-h-dvh text-gray-200 text-sm flex flex-col justify-between">
        <section>
          <div className=" flex justify-between pl-4 px-5 py-4 ">
            <RiOpenaiFill className="text-xl" />
            <BsLayoutSidebar className="rounded-sm" />
          </div>

          {/* further details */}
          <div className="px-3 pl-5 flex flex-col gap-10 text-sm py-4">
            {/* chat details */}

            <div className=" flex flex-col gap-4 items-start">
              <div className="flex gap-2 items-center">
                <FaRegPenToSquare className="text-base" />
                <p>New chat</p>
              </div>

              <div className="flex gap-2 items-center">
                <IoSearchOutline className="text-xl" />
                <p>Search chats</p>
              </div>

              <div className="flex gap-2 items-center">
                <IoImagesOutline className="text-base" />
                <p>Library</p>
              </div>
            </div>

            {/* gpts */}

            <div className=" flex flex-col gap-4 justify-start">
              <div className="flex gap-2 items-center">
                <FaRegCirclePlay className="text-base" />
                <p>Sora</p>
              </div>

              <div className="flex gap-2 items-center">
                <PiCirclesFour className="text-xl" />
                <p>GPTs</p>
              </div>

              <div className="flex gap-2 items-center">
                <FcGlobe className="text-base" />
                <p>image Generator</p>
              </div>
            </div>

            {/* projects */}

            <div className="flex gap-2 items-center">
              <BsFolderPlus />
              <p>Projects</p>
            </div>

            {/* chats list */}

            <div className="flex flex-col gap-2">
              <p className="text-stone-500">Chats</p>
              <ul>
                <li>Casual conversation</li>
              </ul>
            </div>
          </div>
        </section>

        {/* user details footer */}

        <div className=" ">
          <div className=" flex items-center justify-between pl-4 px-5 py-4 ">
            <div>John Doe</div>
            <button className="px-2 py-1 rounded-full border border-gray-500">
              Upgrade
            </button>
          </div>
        </div>
      </section>

      {/* right side */}
      <section className=" bg-[#0c0c2ceb]  text-gray-200 col-span-4  px-50 ">
        <div className=" flex gap-2 pl-4 px-5 py-4 text-base items-center">
          <p>ChatGPT Clone</p>
          <FaChevronDown />
        </div>

        {/* chat area */}

        {/* chat area */}
       <ChatArea/>
      </section>
    </main>
  );
}
