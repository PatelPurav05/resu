"use client";

import React, { useState } from "react";
import { templates, ResumeTemplate } from "@/lib/templates";
import { Button, Card } from "@/components/ui";
import { Badge } from "@/components/ui/Badge";
import { CheckIcon, TemplateIcon } from "@/components/icons";
import styles from "./TemplatePicker.module.scss";

interface TemplatePickerProps {
  selectedTemplate: string;
  onSelectTemplate: (template: ResumeTemplate) => void;
}

export const TemplatePicker: React.FC<TemplatePickerProps> = ({
  selectedTemplate,
  onSelectTemplate,
}) => {
  const [filter, setFilter] = useState<string>("all");

  const categories = [
    { value: "all", label: "All" },
    { value: "professional", label: "Professional" },
    { value: "modern", label: "Modern" },
    { value: "minimal", label: "Minimal" },
    { value: "creative", label: "Creative" },
  ];

  const filteredTemplates = filter === "all" 
    ? templates 
    : templates.filter((t) => t.category === filter);

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <div className={styles.title}>
          <TemplateIcon width={20} height={20} />
          <h3>Templates</h3>
        </div>
        <p className={styles.subtitle}>Choose a template to get started</p>
      </div>

      <div className={styles.filters}>
        {categories.map((cat) => (
          <button
            key={cat.value}
            className={`${styles.filterButton} ${filter === cat.value ? styles.active : ""}`}
            onClick={() => setFilter(cat.value)}
          >
            {cat.label}
          </button>
        ))}
      </div>

      <div className={styles.grid}>
        {filteredTemplates.map((template) => (
          <Card
            key={template.id}
            className={`${styles.templateCard} ${selectedTemplate === template.id ? styles.selected : ""}`}
            padding="sm"
            onClick={() => onSelectTemplate(template)}
          >
            <div className={styles.preview}>
              <div className={styles.previewPlaceholder}>
                <span>{template.name.charAt(0)}</span>
              </div>
              {selectedTemplate === template.id && (
                <div className={styles.selectedBadge}>
                  <CheckIcon width={14} height={14} />
                </div>
              )}
            </div>
            <div className={styles.info}>
              <h4>{template.name}</h4>
              <p>{template.description}</p>
              <div className={styles.badges}>
                <Badge size="sm" variant="default">
                  {template.category}
                </Badge>
                {template.atsOptimized && (
                  <Badge size="sm" variant="success">
                    ATS Ready
                  </Badge>
                )}
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};
