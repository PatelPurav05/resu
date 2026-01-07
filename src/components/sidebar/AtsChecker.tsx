"use client";

import React, { useMemo } from "react";
import { Card } from "@/components/ui";
import { Badge } from "@/components/ui/Badge";
import { CheckIcon, AlertIcon } from "@/components/icons";
import styles from "./AtsChecker.module.scss";

interface AtsCheckerProps {
  latexContent: string;
}

interface AtsCheck {
  id: string;
  name: string;
  description: string;
  passed: boolean;
}

export const AtsChecker: React.FC<AtsCheckerProps> = ({ latexContent }) => {
  const checks = useMemo<AtsCheck[]>(() => {
    const content = latexContent.toLowerCase();
    
    return [
      {
        id: "contact-info",
        name: "Contact Information",
        description: "Includes email, phone, or location",
        passed: content.includes("@") || content.includes("phone") || content.includes("("),
      },
      {
        id: "sections",
        name: "Clear Sections",
        description: "Uses section headers for organization",
        passed: content.includes("\\section"),
      },
      {
        id: "experience",
        name: "Work Experience",
        description: "Contains experience or work history",
        passed: content.includes("experience") || content.includes("work"),
      },
      {
        id: "education",
        name: "Education Section",
        description: "Includes education credentials",
        passed: content.includes("education") || content.includes("degree") || content.includes("university"),
      },
      {
        id: "skills",
        name: "Skills Listed",
        description: "Highlights relevant skills",
        passed: content.includes("skills") || content.includes("technologies"),
      },
      {
        id: "no-tables",
        name: "Simple Formatting",
        description: "Avoids complex tables that confuse ATS",
        passed: !content.includes("\\begin{tabular}"),
      },
      {
        id: "no-images",
        name: "No Images",
        description: "Text-only content for ATS compatibility",
        passed: !content.includes("\\includegraphics"),
      },
      {
        id: "standard-fonts",
        name: "Standard Fonts",
        description: "Uses readable, standard fonts",
        passed: !content.includes("\\usefont") && !content.includes("comic"),
      },
    ];
  }, [latexContent]);

  const score = useMemo(() => {
    const passed = checks.filter((c) => c.passed).length;
    return Math.round((passed / checks.length) * 100);
  }, [checks]);

  const getScoreVariant = () => {
    if (score >= 80) return "success";
    if (score >= 60) return "warning";
    return "danger";
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h3>ATS Compatibility</h3>
        <p>Ensure your resume passes applicant tracking systems</p>
      </div>

      <Card className={styles.scoreCard} padding="md" variant="outlined">
        <div className={styles.scoreCircle} data-score={getScoreVariant()}>
          <span className={styles.scoreValue}>{score}</span>
          <span className={styles.scoreLabel}>Score</span>
        </div>
        <div className={styles.scoreText}>
          <Badge variant={getScoreVariant()}>
            {score >= 80 ? "Excellent" : score >= 60 ? "Good" : "Needs Work"}
          </Badge>
          <p>
            {score >= 80
              ? "Your resume is well-optimized for ATS"
              : score >= 60
              ? "Some improvements could help"
              : "Consider making changes for better results"}
          </p>
        </div>
      </Card>

      <div className={styles.checksList}>
        {checks.map((check) => (
          <div
            key={check.id}
            className={`${styles.checkItem} ${check.passed ? styles.passed : styles.failed}`}
          >
            <div className={styles.checkIcon}>
              {check.passed ? (
                <CheckIcon width={14} height={14} />
              ) : (
                <AlertIcon width={14} height={14} />
              )}
            </div>
            <div className={styles.checkContent}>
              <span className={styles.checkName}>{check.name}</span>
              <span className={styles.checkDescription}>{check.description}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
