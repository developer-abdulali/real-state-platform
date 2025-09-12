import { MailIcon, MapPinIcon, SquarePenIcon } from "lucide-react";
import Image from "next/image";
import React from "react";

export default function UpdateStore() {
  return (
    <div className="bg-slate-50 rounded-xl p-6 md:p-10 mt-6 flex flex-col md:flex-row items-center gap-6 shadow-xs">
      <Image
        src=""
        // src={storeInfo.logo}
        alt=""
        className="size-32 sm:size-38 object-cover border-2 border-slate-100 rounded-md"
        width={200}
        height={200}
      />
      <div className="relative text-center md:text-left w-full">
        <h1 className="text-3xl font-semibold text-slate-800">
          storeInfo name
        </h1>
        <p className="text-sm text-slate-600 mt-2 max-w-lg">
          storeInfo description
        </p>
        <div className="text-xs text-slate-500 mt-4 space-y-1"></div>
        <div className="space-y-2 text-sm text-slate-500">
          <div className="flex items-center">
            <MapPinIcon className="w-4 h-4 text-gray-500 mr-2" />
            <span>storeInfo address</span>
          </div>
          <div className="flex items-center">
            <MailIcon className="w-4 h-4 text-gray-500 mr-2" />
            <span>storeInfo email</span>
          </div>
        </div>

        {/* edit btn */}
        <button className="absolute top-1 right-1">
          <SquarePenIcon className="w-4 h-4 text-gray-500" />
        </button>
      </div>
    </div>
  );
}
