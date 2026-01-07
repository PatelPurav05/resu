"use client";

import React, { useState, useCallback, useMemo } from "react";
import { Header } from "./Header";
import { Sidebar } from "./Sidebar";
import { Background } from "./Background";
import { LatexEditor } from "@/components/editor/LatexEditor";
import { DocumentEditor } from "@/components/editor/DocumentEditor";
import { ResumePreview } from "@/components/editor/ResumePreview";
import { templates, ResumeTemplate } from "@/lib/templates";
import { 
  ResumeData, 
  createEmptyResume, 
  resumeToLatex,
  generateId,
  defaultSectionConfigs,
} from "@/lib/resume/types";
import { exportToPdf } from "@/lib/export";
import { IconButton, Tooltip } from "@/components/ui";
import { 
  DocumentIcon, 
  CodeIcon, 
  SplitIcon, 
  EyeIcon 
} from "@/components/icons";
import styles from "./EditorLayout.module.scss";

type EditorMode = "wysiwyg" | "latex" | "split" | "preview";

// Parse LaTeX back to ResumeData (simplified - a real implementation would be more robust)
const parseLatexToResumeData = (latex: string): ResumeData => {
  const data = createEmptyResume();
  
  // Extract name from header
  const nameMatch = latex.match(/\\Huge\\bfseries\s*([^}\\]+)/);
  if (nameMatch) data.contact.name = nameMatch[1].trim();
  
  // Extract email
  const emailMatch = latex.match(/mailto:([^}]+)\}/);
  if (emailMatch) data.contact.email = emailMatch[1].trim();
  
  // Extract sections and content (simplified parsing)
  // In production, you'd want a proper LaTeX parser
  
  return data;
};

// Sample resume data for initial state
const sampleResumeData: ResumeData = {
  contact: {
    name: "John Doe",
    email: "john.doe@example.com",
    phone: "(555) 123-4567",
    location: "San Francisco, CA",
    linkedin: "linkedin.com/in/johndoe",
    github: "github.com/johndoe",
  },
  summary: "Experienced software engineer with 5+ years building scalable web applications. Passionate about creating elegant solutions to complex problems.",
  experience: [
    {
      id: generateId(),
      company: "Tech Company",
      title: "Senior Software Engineer",
      location: "San Francisco, CA",
      startDate: "Jan 2021",
      endDate: "",
      current: true,
      bullets: [
        "Led development of microservices architecture serving 10M+ daily requests",
        "Mentored team of 4 junior developers, improving team velocity by 35%",
        "Implemented CI/CD pipeline reducing deployment time from 2 hours to 15 minutes",
      ],
    },
    {
      id: generateId(),
      company: "Startup Inc",
      title: "Software Engineer",
      location: "San Francisco, CA",
      startDate: "Jun 2018",
      endDate: "Dec 2020",
      current: false,
      bullets: [
        "Built React-based dashboard used by 500+ enterprise clients",
        "Designed and implemented RESTful API with Node.js and PostgreSQL",
        "Reduced page load time by 60% through performance optimization",
      ],
    },
  ],
  education: [
    {
      id: generateId(),
      school: "University of California, Berkeley",
      degree: "B.S. Computer Science",
      graduationDate: "May 2018",
      gpa: "3.8",
    },
  ],
  skills: [
    {
      id: generateId(),
      name: "Languages",
      skills: ["JavaScript", "TypeScript", "Python", "Go"],
    },
    {
      id: generateId(),
      name: "Frameworks",
      skills: ["React", "Node.js", "Next.js", "Django"],
    },
    {
      id: generateId(),
      name: "Tools",
      skills: ["Git", "Docker", "Kubernetes", "AWS"],
    },
  ],
  projects: [
    {
      id: generateId(),
      name: "Open Source CLI Tool",
      description: "A command-line tool for developer productivity",
      technologies: ["Go", "Cobra", "SQLite"],
      bullets: [
        "Created CLI tool with 2,000+ GitHub stars",
        "Implemented plugin system for extensibility",
      ],
    },
  ],
  certifications: [],
  languages: [],
  customSections: [],
  sectionOrder: ["header", "summary", "experience", "education", "skills", "projects"],
  sectionConfigs: { ...defaultSectionConfigs },
};

export const EditorLayout: React.FC = () => {
  const [documentName, setDocumentName] = useState("My Resume");
  const [selectedTemplateId, setSelectedTemplateId] = useState(templates[0].id);
  const [mode, setMode] = useState<EditorMode>("wysiwyg");
  
  // Two sources of truth - synced on mode change
  const [resumeData, setResumeData] = useState<ResumeData>(sampleResumeData);
  const [latexContent, setLatexContent] = useState(() => resumeToLatex(sampleResumeData));

  // Generate LaTeX from resume data
  const generatedLatex = useMemo(() => resumeToLatex(resumeData), [resumeData]);

  const handleSelectTemplate = useCallback((template: ResumeTemplate) => {
    setSelectedTemplateId(template.id);
    setLatexContent(template.latex);
  }, []);

  const handleInsertSnippet = useCallback((snippet: string) => {
    setLatexContent((prev) => prev + "\n\n" + snippet);
  }, []);

  const handleExportPdf = useCallback(async () => {
    try {
      const filename = `${documentName.replace(/[^a-zA-Z0-9]/g, "_")}.pdf`;
      await exportToPdf(resumeData, { filename });
    } catch (error) {
      console.error("PDF export failed:", error);
      alert("Failed to export PDF. Please try again.");
    }
  }, [resumeData, documentName]);

  // Sync data when switching modes
  const handleModeChange = useCallback((newMode: EditorMode) => {
    if (mode === "latex" && newMode !== "latex") {
      // Switching from LaTeX to WYSIWYG - parse LaTeX back (simplified)
      // In production, you'd want proper parsing
    } else if (mode !== "latex" && newMode === "latex") {
      // Switching to LaTeX - generate from data
      setLatexContent(generatedLatex);
    }
    setMode(newMode);
  }, [mode, generatedLatex]);

  // Get the LaTeX to display in preview
  const previewLatex = mode === "latex" ? latexContent : generatedLatex;

  return (
    <div className={styles.container}>
      <Background />
      <Header
        documentName={documentName}
        onDocumentNameChange={setDocumentName}
        onExportPdf={handleExportPdf}
      >
        {/* Mode switcher */}
        <div className={styles.modeSwitch}>
          <Tooltip content="WYSIWYG Editor" position="bottom">
            <IconButton
              label="WYSIWYG Editor"
              onClick={() => handleModeChange("wysiwyg")}
              variant={mode === "wysiwyg" ? "default" : "ghost"}
              size="sm"
            >
              <DocumentIcon width={18} height={18} />
            </IconButton>
          </Tooltip>
          <Tooltip content="Split View" position="bottom">
            <IconButton
              label="Split View"
              onClick={() => handleModeChange("split")}
              variant={mode === "split" ? "default" : "ghost"}
              size="sm"
            >
              <SplitIcon width={18} height={18} />
            </IconButton>
          </Tooltip>
          <Tooltip content="LaTeX Editor" position="bottom">
            <IconButton
              label="LaTeX Editor"
              onClick={() => handleModeChange("latex")}
              variant={mode === "latex" ? "default" : "ghost"}
              size="sm"
            >
              <CodeIcon width={18} height={18} />
            </IconButton>
          </Tooltip>
          <Tooltip content="Preview Only" position="bottom">
            <IconButton
              label="Preview Only"
              onClick={() => handleModeChange("preview")}
              variant={mode === "preview" ? "default" : "ghost"}
              size="sm"
            >
              <EyeIcon width={18} height={18} />
            </IconButton>
          </Tooltip>
        </div>
      </Header>
      <div className={styles.main}>
        <Sidebar
          selectedTemplate={selectedTemplateId}
          onSelectTemplate={handleSelectTemplate}
          onInsertSnippet={handleInsertSnippet}
          latexContent={previewLatex}
        />
        <div className={styles.editorArea}>
          {/* WYSIWYG Mode */}
          {mode === "wysiwyg" && (
            <div className={styles.fullPanel}>
              <div className={styles.panelHeader}>
                <span>Document</span>
                <span className={styles.badge}>WYSIWYG</span>
              </div>
              <div className={styles.panelContent}>
                <DocumentEditor
                  data={resumeData}
                  onChange={setResumeData}
                />
              </div>
            </div>
          )}

          {/* Split Mode */}
          {mode === "split" && (
            <>
              <div className={styles.panel}>
                <div className={styles.panelHeader}>
                  <span>Document</span>
                  <span className={styles.badge}>WYSIWYG</span>
                </div>
                <div className={styles.panelContent}>
                  <DocumentEditor
                    data={resumeData}
                    onChange={setResumeData}
                  />
                </div>
              </div>
              <div className={styles.resizer} />
              <div className={styles.panel}>
                <div className={styles.panelHeader}>
                  <span>Preview</span>
                  <span className={styles.badge}>Live</span>
                </div>
                <div className={styles.panelContent}>
                  <ResumePreview data={resumeData} />
                </div>
              </div>
            </>
          )}

          {/* LaTeX Mode */}
          {mode === "latex" && (
            <>
              <div className={styles.panel}>
                <div className={styles.panelHeader}>
                  <span>LaTeX</span>
                  <span className={styles.badge}>Source</span>
                </div>
                <div className={styles.panelContent}>
                  <LatexEditor
                    value={latexContent}
                    onChange={setLatexContent}
                  />
                </div>
              </div>
              <div className={styles.resizer} />
              <div className={styles.panel}>
                <div className={styles.panelHeader}>
                  <span>Preview</span>
                  <span className={styles.badge}>Live</span>
                </div>
                <div className={styles.panelContent}>
                  <ResumePreview data={resumeData} />
                </div>
              </div>
            </>
          )}

          {/* Preview Only Mode */}
          {mode === "preview" && (
            <div className={styles.fullPanel}>
              <div className={styles.panelHeader}>
                <span>Preview</span>
                <span className={styles.badge}>Final</span>
              </div>
              <div className={styles.panelContent}>
                <ResumePreview data={resumeData} />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
