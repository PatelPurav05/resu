"use client";

import React from "react";
import classNames from "classnames";
import styles from "./IconButton.module.scss";

type IconButtonVariant = "default" | "ghost" | "outline";
type IconButtonSize = "sm" | "md" | "lg";

interface IconButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: IconButtonVariant;
  size?: IconButtonSize;
  label: string; // For accessibility
  children: React.ReactNode;
}

export const IconButton: React.FC<IconButtonProps> = ({
  variant = "default",
  size = "md",
  label,
  children,
  className,
  disabled,
  ...props
}) => {
  return (
    <button
      className={classNames(
        styles.iconButton,
        styles[variant],
        styles[size],
        { [styles.disabled]: disabled },
        className
      )}
      aria-label={label}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  );
};
