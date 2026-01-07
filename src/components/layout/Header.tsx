"use client";

import React from "react";
import { Button } from "@/components/ui";
import { PdfIcon } from "@/components/icons";
import styles from "./Header.module.scss";

interface HeaderProps {
  onExportPdf: () => void;
  documentName?: string;
  onDocumentNameChange?: (name: string) => void;
  children?: React.ReactNode;
}

export const Header: React.FC<HeaderProps> = ({
  onExportPdf,
  documentName = "Untitled Resume",
  onDocumentNameChange,
  children,
}) => {
  return (
    <header className={styles.header}>
      <div className={styles.left}>
        <div className={styles.logo}>
          <span className={styles.logoIcon}>R</span>
          <span className={styles.logoText}>Resu</span>
        </div>
        <div className={styles.divider} />
        <input
          type="text"
          className={styles.documentName}
          value={documentName}
          onChange={(e) => onDocumentNameChange?.(e.target.value)}
          placeholder="Untitled Resume"
        />
      </div>

      <div className={styles.center}>
        {children}
      </div>

      <div className={styles.right}>
        <Button
          variant="primary"
          size="sm"
          leftIcon={<PdfIcon width={16} height={16} />}
          onClick={onExportPdf}
        >
          PDF
        </Button>
      </div>
    </header>
  );
};
