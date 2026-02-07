import React from "react";

const Button = ({
  children,
  ...props
}: Readonly<{
  children: React.ReactNode;
}> &
  React.ComponentProps<"button">) => {
  return (
    <button className="cursor-pointer rounded-xl border-2 px-2 py-1" {...props}>
      {children}
    </button>
  );
};

export default Button;
