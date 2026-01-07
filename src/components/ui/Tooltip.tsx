"use client";

import React, { useState } from "react";
import classNames from "classnames";
import styles from "./Tooltip.module.scss";

interface TooltipProps {
  content: string;
  position?: "top" | "bottom" | "left" | "right";
  children: React.ReactNode;
}

export const Tooltip: React.FC<TooltipProps> = ({
  content,
  position = "top",
  children,
}) => {
  const [isVisible, setIsVisible] = useState(false);

  return (
    <div
      className={styles.container}
      onMouseEnter={() => setIsVisible(true)}
      onMouseLeave={() => setIsVisible(false)}
    >
      {children}
      {isVisible && (
        <div className={classNames(styles.tooltip, styles[position])}>
          {content}
        </div>
      )}
    </div>
  );
};
