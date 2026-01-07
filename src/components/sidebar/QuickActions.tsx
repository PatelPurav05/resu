"use client";

import React from "react";
import { Button, Card } from "@/components/ui";
import { Badge } from "@/components/ui/Badge";
import {
  UserIcon,
  BriefcaseIcon,
  GraduationCapIcon,
  CodeIcon,
  AwardIcon,
  SparkleIcon,
} from "@/components/icons";
import styles from "./QuickActions.module.scss";

interface QuickActionsProps {
  onInsert: (section: string) => void;
}

const sections = [
  {
    id: "header",
    name: "Header",
    icon: UserIcon,
    latex: `% HEADER
\\begin{center}
    {\\Huge\\bfseries Your Name}\\\\[4pt]
    email@example.com $|$ (555) 123-4567 $|$ City, State
\\end{center}`,
  },
  {
    id: "experience",
    name: "Experience",
    icon: BriefcaseIcon,
    latex: `% EXPERIENCE ENTRY
\\textbf{Job Title} \\hfill Start -- End\\\\
\\textit{Company Name} \\hfill Location
\\begin{itemize}
    \\item Achievement or responsibility with measurable impact
    \\item Another key accomplishment
\\end{itemize}`,
  },
  {
    id: "education",
    name: "Education",
    icon: GraduationCapIcon,
    latex: `% EDUCATION ENTRY
\\textbf{Degree Name} \\hfill Graduation Year\\\\
\\textit{University Name} \\hfill GPA: X.X/4.0`,
  },
  {
    id: "skills",
    name: "Skills",
    icon: CodeIcon,
    latex: `% SKILLS
\\section{Skills}
\\textbf{Category 1:} Skill 1, Skill 2, Skill 3\\\\
\\textbf{Category 2:} Skill 4, Skill 5, Skill 6`,
  },
  {
    id: "projects",
    name: "Projects",
    icon: SparkleIcon,
    latex: `% PROJECT ENTRY
\\textbf{Project Name} -- Brief description\\\\
\\textit{Technologies used: Tech 1, Tech 2}
\\begin{itemize}
    \\item Key feature or accomplishment
\\end{itemize}`,
  },
  {
    id: "awards",
    name: "Awards",
    icon: AwardIcon,
    latex: `% AWARDS
\\section{Awards \\& Honors}
\\textbf{Award Name} -- Organization \\hfill Year\\\\
Brief description of the achievement`,
  },
];

export const QuickActions: React.FC<QuickActionsProps> = ({ onInsert }) => {
  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h3>Quick Insert</h3>
        <p>Add common resume sections</p>
      </div>

      <div className={styles.grid}>
        {sections.map((section) => {
          const Icon = section.icon;
          return (
            <button
              key={section.id}
              className={styles.actionButton}
              onClick={() => onInsert(section.latex)}
            >
              <Icon width={18} height={18} />
              <span>{section.name}</span>
            </button>
          );
        })}
      </div>

      <Card className={styles.tipCard} padding="sm" variant="outlined">
        <Badge variant="info" size="sm">Tip</Badge>
        <p>
          Click any button to insert the LaTeX snippet at your cursor position.
          Customize the placeholder text with your information.
        </p>
      </Card>
    </div>
  );
};
