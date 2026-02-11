"use client";

import { useState } from "react";
import { CiMenuBurger } from "react-icons/ci";

import Link from "next/link";

import Button from "../basic/button";

const Sidebar = () => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  return (
    <div
      className={`flex flex-col border-2 p-4 ${isOpen ? "w-1/5" : "bg-amber-10"}`}
    >
      <div>
        <CiMenuBurger
          onClick={() => setIsOpen(!isOpen)}
          className="text-3xl font-bold"
        />
      </div>
      <div className="mt-4">
        {isOpen ? (
          <div className="flex flex-col gap-2">
            <div className="flex justify-around gap-2">
              <Link href={"/todos"}>
                <Button>Todos</Button>
              </Link>
              <Link href={"/chat"}>
                <Button>Chat</Button>
              </Link>
            </div>
            <hr />
            <h1 className="text-2xl font-bold">Chats</h1>
            <div></div>
          </div>
        ) : (
          <></>
        )}
      </div>
    </div>
  );
};

export default Sidebar;
