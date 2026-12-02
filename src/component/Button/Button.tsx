import type React from "react";

type ButtonProps = {
  classname?: string;
  type?: "button" | "submit" | "reset" | undefined;
  disabled?: boolean;
  onClick?: () => void;
  children: React.ReactNode;
};

function Button(props: ButtonProps) {
  const { classname, type, disabled, onClick, children } = props;

  return (
    <>
      <button
        className={classname}
        type={type}
        disabled={disabled}
        onClick={onClick}
      >
        {children}
      </button>
    </>
  );
}

export default Button;
