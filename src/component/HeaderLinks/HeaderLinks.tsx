import type React from "react";
import style from "./Button.module.css";

type ButtonProps = {
  type?: "button" | "submit" | "reset" | undefined;
  disabled?: boolean;
  onClick?: () => void;
  children: React.ReactNode;
};

function Button(props: ButtonProps) {
  const { onClick, children } = props;

  return (
    <p className={style.HeaderLinks} onClick={onClick}>
      {children}
    </p>
  );
}

export default Button;
