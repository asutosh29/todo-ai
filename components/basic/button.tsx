import React from "react";

const Button = ({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) => {
  return (
    <button className="cursor-pointer rounded-xl border-2 px-2 py-1">
      {children}
    </button>
  );
};

export default Button;
