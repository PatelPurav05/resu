"use client";

import React from "react";
import styles from "./Background.module.scss";

interface BackgroundProps {
  children?: React.ReactNode;
}

export const Background: React.FC<BackgroundProps> = ({ children }) => {
  return (
    <div className={styles.background}>
      {/* Gradient */}
      <div className={styles.gradient} />
      
      {/* Paper grain texture */}
      <div className={styles.grain} />
      
      {/* Content */}
      {children}
    </div>
  );
};
