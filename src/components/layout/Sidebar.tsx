"use client";

import React from "react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/Tabs";
import { TemplatePicker } from "@/components/sidebar/TemplatePicker";
import { QuickActions } from "@/components/sidebar/QuickActions";
import { AtsChecker } from "@/components/sidebar/AtsChecker";
import { ResumeTemplate } from "@/lib/templates";
import styles from "./Sidebar.module.scss";

interface SidebarProps {
  selectedTemplate: string;
  onSelectTemplate: (template: ResumeTemplate) => void;
  onInsertSnippet: (snippet: string) => void;
  latexContent: string;
}

export const Sidebar: React.FC<SidebarProps> = ({
  selectedTemplate,
  onSelectTemplate,
  onInsertSnippet,
  latexContent,
}) => {
  return (
    <aside className={styles.sidebar}>
      <Tabs defaultValue="templates">
        <TabsList className={styles.tabsList}>
          <TabsTrigger value="templates">Templates</TabsTrigger>
          <TabsTrigger value="insert">Insert</TabsTrigger>
          <TabsTrigger value="ats">ATS</TabsTrigger>
        </TabsList>

        <TabsContent value="templates" className={styles.tabContent}>
          <TemplatePicker
            selectedTemplate={selectedTemplate}
            onSelectTemplate={onSelectTemplate}
          />
        </TabsContent>

        <TabsContent value="insert" className={styles.tabContent}>
          <QuickActions onInsert={onInsertSnippet} />
        </TabsContent>

        <TabsContent value="ats" className={styles.tabContent}>
          <AtsChecker latexContent={latexContent} />
        </TabsContent>
      </Tabs>
    </aside>
  );
};
