"use client";

import React from "react";
import classNames from "classnames";
import styles from "./Badge.module.scss";

type BadgeVariant = "default" | "success" | "warning" | "danger" | "info";
type BadgeSize = "sm" | "md";

interface BadgeProps {
  variant?: BadgeVariant;
  size?: BadgeSize;
  children: React.ReactNode;
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({
  variant = "default",
  size = "md",
  children,
  className,
}) => {
  return (
    <span className={classNames(styles.badge, styles[variant], styles[size], className)}>
      {children}
    </span>
  );
};
