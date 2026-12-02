import type React from "react";
import style from "./Button.module.css";

type ButtonProps = {
  type?: "button" | "submit" | "reset" | undefined;
  disabled?: boolean;
  onClick?: () => void;
  children: React.ReactNode;
};

function Button(props: ButtonProps) {
  const { type, disabled, onClick, children } = props;

  return (
    <button
      className={style.button}
      type={type}
      disabled={disabled}
      onClick={onClick}
    >
      {children}
    </button>
  );
}

export default Button;
