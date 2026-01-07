// Resume data structure with customization support

// Field layout options
export type FieldLayout = "inline" | "stacked" | "hidden";
export type DatePosition = "right" | "below-title" | "inline";
export type GPAPosition = "right" | "below" | "inline" | "hidden";

// Section configuration
export interface SectionConfig {
  id: string;
  type: SectionType;
  title: string;
  visible: boolean;
  order: number;
  layout?: {
    datePosition?: DatePosition;
    gpaPosition?: GPAPosition;
    showLocation?: boolean;
    showBullets?: boolean;
    compactMode?: boolean;
  };
}

export type SectionType = 
  | "header"
  | "summary"
  | "experience"
  | "education"
  | "skills"
  | "projects"
  | "certifications"
  | "languages"
  | "custom";

// Contact info
export interface ContactInfo {
  name: string;
  email: string;
  phone?: string;
  location?: string;
  linkedin?: string;
  github?: string;
  website?: string;
  portfolio?: string;
}

// Experience entry
export interface ExperienceEntry {
  id: string;
  company: string;
  title: string;
  location: string;
  startDate: string;
  endDate: string;
  current: boolean;
  bullets: string[];
  technologies?: string[];
}

// Education entry
export interface EducationEntry {
  id: string;
  school: string;
  degree: string;
  field?: string;
  graduationDate: string;
  gpa?: string;
  honors?: string[];
  coursework?: string[];
}

// Skill category
export interface SkillCategory {
  id: string;
  name: string;
  skills: string[];
}

// Project entry
export interface ProjectEntry {
  id: string;
  name: string;
  description?: string;
  technologies: string[];
  bullets: string[];
  link?: string;
  date?: string;
}

// Certification entry
export interface CertificationEntry {
  id: string;
  name: string;
  issuer: string;
  date?: string;
  expiry?: string;
  credentialId?: string;
}

// Language entry
export interface LanguageEntry {
  id: string;
  language: string;
  proficiency: "native" | "fluent" | "advanced" | "intermediate" | "basic";
}

// Custom section entry
export interface CustomSectionEntry {
  id: string;
  title: string;
  subtitle?: string;
  date?: string;
  description?: string;
  bullets: string[];
}

// Custom section
export interface CustomSection {
  id: string;
  name: string;
  entries: CustomSectionEntry[];
}

// Full resume data
export interface ResumeData {
  contact: ContactInfo;
  summary?: string;
  experience: ExperienceEntry[];
  education: EducationEntry[];
  skills: SkillCategory[];
  projects: ProjectEntry[];
  certifications: CertificationEntry[];
  languages: LanguageEntry[];
  customSections: CustomSection[];
  sectionOrder: string[]; // IDs of sections in display order
  sectionConfigs: Record<string, SectionConfig>;
}

// Default section configurations
export const defaultSectionConfigs: Record<string, SectionConfig> = {
  header: { id: "header", type: "header", title: "Header", visible: true, order: 0 },
  summary: { id: "summary", type: "summary", title: "Professional Summary", visible: true, order: 1 },
  experience: { 
    id: "experience", 
    type: "experience", 
    title: "Experience", 
    visible: true, 
    order: 2,
    layout: { datePosition: "right", showLocation: true, showBullets: true }
  },
  education: { 
    id: "education", 
    type: "education", 
    title: "Education", 
    visible: true, 
    order: 3,
    layout: { datePosition: "right", gpaPosition: "right", showLocation: false }
  },
  skills: { id: "skills", type: "skills", title: "Skills", visible: true, order: 4 },
  projects: { 
    id: "projects", 
    type: "projects", 
    title: "Projects", 
    visible: true, 
    order: 5,
    layout: { showBullets: true }
  },
  certifications: { id: "certifications", type: "certifications", title: "Certifications", visible: false, order: 6 },
  languages: { id: "languages", type: "languages", title: "Languages", visible: false, order: 7 },
};

// Generate unique ID
export const generateId = (): string => {
  return Math.random().toString(36).substring(2, 11);
};

// Create empty resume data
export const createEmptyResume = (): ResumeData => ({
  contact: {
    name: "",
    email: "",
  },
  experience: [],
  education: [],
  skills: [],
  projects: [],
  certifications: [],
  languages: [],
  customSections: [],
  sectionOrder: ["header", "summary", "experience", "education", "skills", "projects"],
  sectionConfigs: { ...defaultSectionConfigs },
});

// Helper to escape LaTeX special characters
const escapeLatex = (str: string): string => {
  return str
    .replace(/\\/g, "\\textbackslash{}")
    .replace(/&/g, "\\&")
    .replace(/%/g, "\\%")
    .replace(/\$/g, "\\$")
    .replace(/#/g, "\\#")
    .replace(/_/g, "\\_")
    .replace(/\{/g, "\\{")
    .replace(/\}/g, "\\}")
    .replace(/~/g, "\\textasciitilde{}")
    .replace(/\^/g, "\\textasciicircum{}");
};

// Convert ResumeData to LaTeX
export const resumeToLatex = (data: ResumeData): string => {
  const escape = escapeLatex;

  let latex = `\\documentclass[11pt,a4paper]{article}
\\usepackage[margin=0.75in]{geometry}
\\usepackage{enumitem}
\\usepackage{titlesec}
\\usepackage{hyperref}
\\usepackage{xcolor}

\\definecolor{primary}{RGB}{79, 70, 229}
\\definecolor{darkgray}{RGB}{51, 65, 85}

\\pagestyle{empty}
\\setlist[itemize]{nosep, leftmargin=*}
\\titleformat{\\section}{\\large\\bfseries\\color{darkgray}}{}{0em}{}[\\titlerule]
\\titlespacing*{\\section}{0pt}{12pt}{8pt}

\\begin{document}

`;

  // Render sections in order
  for (const sectionId of data.sectionOrder) {
    const config = data.sectionConfigs[sectionId];
    if (!config || !config.visible) continue;

    switch (config.type) {
      case "header":
        latex += renderHeader(data, escape);
        break;
      case "summary":
        if (data.summary) {
          latex += `\\section{${config.title}}
${escape(data.summary)}

`;
        }
        break;
      case "experience":
        if (data.experience.length > 0) {
          latex += renderExperience(data, config, escape);
        }
        break;
      case "education":
        if (data.education.length > 0) {
          latex += renderEducation(data, config, escape);
        }
        break;
      case "skills":
        if (data.skills.length > 0) {
          latex += renderSkills(data, config, escape);
        }
        break;
      case "projects":
        if (data.projects.length > 0) {
          latex += renderProjects(data, config, escape);
        }
        break;
      case "certifications":
        if (data.certifications.length > 0) {
          latex += renderCertifications(data, config, escape);
        }
        break;
      case "languages":
        if (data.languages.length > 0) {
          latex += renderLanguages(data, config, escape);
        }
        break;
      case "custom":
        const customSection = data.customSections.find(s => s.id === sectionId);
        if (customSection && customSection.entries.length > 0) {
          latex += renderCustomSection(customSection, config, escape);
        }
        break;
    }
  }

  latex += `\\end{document}`;
  return latex;
};

// Render header
function renderHeader(data: ResumeData, escape: (s: string) => string): string {
  let latex = `\\begin{center}
    {\\Huge\\bfseries ${escape(data.contact.name)}}\\\\[4pt]
`;
  
  const contactParts: string[] = [];
  if (data.contact.email) {
    contactParts.push(`\\href{mailto:${data.contact.email}}{${escape(data.contact.email)}}`);
  }
  if (data.contact.phone) {
    contactParts.push(escape(data.contact.phone));
  }
  if (data.contact.location) {
    contactParts.push(escape(data.contact.location));
  }
  if (data.contact.linkedin) {
    contactParts.push(`\\href{https://${data.contact.linkedin}}{LinkedIn}`);
  }
  if (data.contact.github) {
    contactParts.push(`\\href{https://${data.contact.github}}{GitHub}`);
  }
  if (data.contact.website) {
    contactParts.push(`\\href{${data.contact.website}}{Website}`);
  }
  if (data.contact.portfolio) {
    contactParts.push(`\\href{${data.contact.portfolio}}{Portfolio}`);
  }
  
  latex += `    ${contactParts.join(" $|$ ")}
\\end{center}

`;
  return latex;
}

// Render experience section
function renderExperience(data: ResumeData, config: SectionConfig, escape: (s: string) => string): string {
  const layout = config.layout || {};
  let latex = `\\section{${config.title}}

`;
  
  for (const exp of data.experience) {
    const dateStr = `${escape(exp.startDate)} -- ${exp.current ? "Present" : escape(exp.endDate)}`;
    
    if (layout.datePosition === "below-title") {
      latex += `\\textbf{${escape(exp.title)}}\\\\
\\textit{${escape(exp.company)}} \\hfill ${dateStr}`;
      if (layout.showLocation !== false && exp.location) {
        latex += ` | ${escape(exp.location)}`;
      }
      latex += `\n`;
    } else {
      latex += `\\textbf{${escape(exp.title)}} \\hfill ${dateStr}\\\\
\\textit{${escape(exp.company)}}`;
      if (layout.showLocation !== false && exp.location) {
        latex += ` \\hfill ${escape(exp.location)}`;
      }
      latex += `\n`;
    }
    
    if (layout.showBullets !== false && exp.bullets.length > 0) {
      latex += `\\begin{itemize}
`;
      for (const bullet of exp.bullets) {
        latex += `    \\item ${escape(bullet)}
`;
      }
      latex += `\\end{itemize}

`;
    }
  }
  
  return latex;
}

// Render education section
function renderEducation(data: ResumeData, config: SectionConfig, escape: (s: string) => string): string {
  const layout = config.layout || {};
  let latex = `\\section{${config.title}}

`;
  
  for (const edu of data.education) {
    const degree = edu.field ? `${edu.degree} in ${edu.field}` : edu.degree;
    
    latex += `\\textbf{${escape(degree)}} \\hfill ${escape(edu.graduationDate)}\\\\
\\textit{${escape(edu.school)}}`;
    
    if (edu.gpa && layout.gpaPosition !== "hidden") {
      if (layout.gpaPosition === "inline") {
        latex += ` | GPA: ${escape(edu.gpa)}`;
      } else {
        latex += ` \\hfill GPA: ${escape(edu.gpa)}`;
      }
    }
    latex += `

`;
    
    if (edu.honors && edu.honors.length > 0) {
      latex += `\\textit{Honors: ${edu.honors.map(h => escape(h)).join(", ")}}\\\\
`;
    }
    
    if (edu.coursework && edu.coursework.length > 0) {
      latex += `\\textit{Relevant Coursework: ${edu.coursework.map(c => escape(c)).join(", ")}}

`;
    }
  }
  
  return latex;
}

// Render skills section
function renderSkills(data: ResumeData, config: SectionConfig, escape: (s: string) => string): string {
  let latex = `\\section{${config.title}}

`;
  
  for (const category of data.skills) {
    latex += `\\textbf{${escape(category.name)}:} ${category.skills.map(s => escape(s)).join(", ")}\\\\
`;
  }
  latex += `
`;
  
  return latex;
}

// Render projects section
function renderProjects(data: ResumeData, config: SectionConfig, escape: (s: string) => string): string {
  const layout = config.layout || {};
  let latex = `\\section{${config.title}}

`;
  
  for (const project of data.projects) {
    latex += `\\textbf{${escape(project.name)}}`;
    if (project.description) {
      latex += ` -- ${escape(project.description)}`;
    }
    if (project.link) {
      latex += ` \\hfill \\href{${project.link}}{Link}`;
    }
    if (project.date) {
      latex += ` \\hfill ${escape(project.date)}`;
    }
    latex += `\\\\
`;
    
    if (project.technologies.length > 0) {
      latex += `\\textit{Technologies: ${project.technologies.map(t => escape(t)).join(", ")}}
`;
    }
    
    if (layout.showBullets !== false && project.bullets.length > 0) {
      latex += `\\begin{itemize}
`;
      for (const bullet of project.bullets) {
        latex += `    \\item ${escape(bullet)}
`;
      }
      latex += `\\end{itemize}

`;
    }
  }
  
  return latex;
}

// Render certifications section
function renderCertifications(data: ResumeData, config: SectionConfig, escape: (s: string) => string): string {
  let latex = `\\section{${config.title}}

`;
  
  for (const cert of data.certifications) {
    latex += `\\textbf{${escape(cert.name)}}`;
    if (cert.date) {
      latex += ` \\hfill ${escape(cert.date)}`;
    }
    latex += `\\\\
`;
    latex += `\\textit{${escape(cert.issuer)}}`;
    if (cert.credentialId) {
      latex += ` | ID: ${escape(cert.credentialId)}`;
    }
    latex += `

`;
  }
  
  return latex;
}

// Render languages section
function renderLanguages(data: ResumeData, config: SectionConfig, escape: (s: string) => string): string {
  let latex = `\\section{${config.title}}

`;
  
  const langParts = data.languages.map(lang => 
    `${escape(lang.language)} (${lang.proficiency})`
  );
  latex += langParts.join(" $|$ ") + `

`;
  
  return latex;
}

// Render custom section
function renderCustomSection(section: CustomSection, config: SectionConfig, escape: (s: string) => string): string {
  let latex = `\\section{${config.title || section.name}}

`;
  
  for (const entry of section.entries) {
    latex += `\\textbf{${escape(entry.title)}}`;
    if (entry.date) {
      latex += ` \\hfill ${escape(entry.date)}`;
    }
    latex += `\\\\
`;
    
    if (entry.subtitle) {
      latex += `\\textit{${escape(entry.subtitle)}}\\\\
`;
    }
    
    if (entry.description) {
      latex += `${escape(entry.description)}
`;
    }
    
    if (entry.bullets.length > 0) {
      latex += `\\begin{itemize}
`;
      for (const bullet of entry.bullets) {
        latex += `    \\item ${escape(bullet)}
`;
      }
      latex += `\\end{itemize}

`;
    }
  }
  
  return latex;
}
