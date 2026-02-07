"use client";

import { useState } from "react";
import { CiMenuBurger } from "react-icons/ci";

const Sidebar = () => {
  const [isOpen, setIsOpen] = useState<boolean>(true);
  return (
    <div className="relative lg:h-screen lg:w-1/3">
      <div className="border border-black">
        <CiMenuBurger onClick={() => setIsOpen(!isOpen)} />
        {isOpen ? <>Open</> : <></>}
      </div>
    </div>
  );
};

export default Sidebar;
