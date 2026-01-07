export interface ResumeTemplate {
  id: string;
  name: string;
  description: string;
  preview: string;
  category: "professional" | "modern" | "minimal" | "creative";
  atsOptimized: boolean;
  latex: string;
}

export const templates: ResumeTemplate[] = [
  {
    id: "professional-classic",
    name: "Professional Classic",
    description: "A clean, traditional resume format perfect for corporate roles. ATS-friendly with clear sections.",
    preview: "/templates/professional-classic.png",
    category: "professional",
    atsOptimized: true,
    latex: `\\documentclass[11pt,a4paper]{article}
\\usepackage[margin=0.75in]{geometry}
\\usepackage{enumitem}
\\usepackage{titlesec}
\\usepackage{hyperref}
\\usepackage{xcolor}

% Colors
\\definecolor{primary}{RGB}{79, 70, 229}
\\definecolor{darkgray}{RGB}{51, 65, 85}

% Formatting
\\pagestyle{empty}
\\setlist[itemize]{nosep, leftmargin=*}
\\titleformat{\\section}{\\large\\bfseries\\color{darkgray}}{}{0em}{}[\\titlerule]
\\titlespacing*{\\section}{0pt}{12pt}{8pt}

\\begin{document}

% HEADER
\\begin{center}
    {\\Huge\\bfseries Your Name}\\\\[4pt]
    \\href{mailto:email@example.com}{email@example.com} $|$
    (555) 123-4567 $|$
    \\href{https://linkedin.com/in/yourprofile}{LinkedIn} $|$
    \\href{https://github.com/yourusername}{GitHub}
\\end{center}

% SUMMARY
\\section{Professional Summary}
Results-driven software engineer with 5+ years of experience in full-stack development. Proven track record of delivering scalable solutions and leading cross-functional teams. Passionate about building products that make a difference.

% EXPERIENCE
\\section{Experience}

\\textbf{Senior Software Engineer} \\hfill Jan 2022 -- Present\\\\
\\textit{Tech Company Inc.} \\hfill San Francisco, CA
\\begin{itemize}
    \\item Led development of microservices architecture, reducing system latency by 40\\%
    \\item Mentored team of 5 junior engineers, conducting code reviews and pair programming
    \\item Implemented CI/CD pipeline that reduced deployment time from 2 hours to 15 minutes
\\end{itemize}

\\vspace{8pt}
\\textbf{Software Engineer} \\hfill Jun 2019 -- Dec 2021\\\\
\\textit{Startup Co.} \\hfill New York, NY
\\begin{itemize}
    \\item Built React-based dashboard serving 10,000+ daily active users
    \\item Designed and implemented RESTful APIs using Node.js and PostgreSQL
    \\item Collaborated with product team to define technical requirements and timelines
\\end{itemize}

% EDUCATION
\\section{Education}

\\textbf{Bachelor of Science in Computer Science} \\hfill May 2019\\\\
\\textit{University of California, Berkeley} \\hfill GPA: 3.8/4.0

% SKILLS
\\section{Skills}

\\textbf{Languages:} JavaScript, TypeScript, Python, Java, SQL\\\\
\\textbf{Frameworks:} React, Node.js, Express, Django, Spring Boot\\\\
\\textbf{Tools:} Git, Docker, Kubernetes, AWS, PostgreSQL, MongoDB

\\end{document}`,
  },
  {
    id: "modern-minimal",
    name: "Modern Minimal",
    description: "A sleek, minimalist design with subtle accents. Perfect for tech and design roles.",
    preview: "/templates/modern-minimal.png",
    category: "modern",
    atsOptimized: true,
    latex: `\\documentclass[11pt,a4paper]{article}
\\usepackage[margin=0.7in]{geometry}
\\usepackage{enumitem}
\\usepackage{titlesec}
\\usepackage{hyperref}
\\usepackage{xcolor}
\\usepackage{fontawesome5}

% Colors
\\definecolor{accent}{RGB}{99, 102, 241}
\\definecolor{text}{RGB}{15, 23, 42}
\\definecolor{subtext}{RGB}{100, 116, 139}

% Formatting
\\pagestyle{empty}
\\setlist[itemize]{nosep, leftmargin=1em}
\\titleformat{\\section}{\\normalsize\\bfseries\\uppercase\\color{accent}}{}{0em}{}
\\titlespacing*{\\section}{0pt}{16pt}{8pt}

\\begin{document}

% HEADER
\\begin{center}
    {\\LARGE\\bfseries\\color{text} Your Name}\\\\[8pt]
    {\\small\\color{subtext}
    \\faEnvelope\\ email@example.com \\quad
    \\faPhone\\ (555) 123-4567 \\quad
    \\faLinkedin\\ linkedin.com/in/you \\quad
    \\faGithub\\ github.com/you
    }
\\end{center}

\\vspace{8pt}

% EXPERIENCE
\\section{Experience}

{\\bfseries Senior Product Designer} \\hfill {\\color{subtext}2022 -- Present}\\\\
{\\color{subtext}Design Studio} \\hfill {\\color{subtext}Remote}
\\begin{itemize}
    \\item Redesigned core product experience, increasing user engagement by 35\\%
    \\item Led design system initiative, creating 100+ reusable components
    \\item Conducted user research with 50+ participants to validate design decisions
\\end{itemize}

\\vspace{10pt}
{\\bfseries Product Designer} \\hfill {\\color{subtext}2020 -- 2022}\\\\
{\\color{subtext}Tech Startup} \\hfill {\\color{subtext}San Francisco, CA}
\\begin{itemize}
    \\item Designed mobile app from concept to launch, achieving 4.8 App Store rating
    \\item Created interactive prototypes for stakeholder presentations
    \\item Collaborated with engineering to ensure pixel-perfect implementation
\\end{itemize}

% EDUCATION
\\section{Education}

{\\bfseries B.A. in Design} \\hfill {\\color{subtext}2020}\\\\
{\\color{subtext}Rhode Island School of Design}

% SKILLS
\\section{Skills}

{\\bfseries Design:} Figma, Sketch, Adobe Creative Suite, Prototyping, User Research\\\\
{\\bfseries Development:} HTML, CSS, JavaScript, React, Framer\\\\
{\\bfseries Methods:} Design Thinking, Agile, Design Systems, A/B Testing

\\end{document}`,
  },
  {
    id: "tech-simple",
    name: "Tech Simple",
    description: "Optimized for software engineering roles. Clean layout with emphasis on technical skills.",
    preview: "/templates/tech-simple.png",
    category: "minimal",
    atsOptimized: true,
    latex: `\\documentclass[10pt,a4paper]{article}
\\usepackage[margin=0.5in]{geometry}
\\usepackage{enumitem}
\\usepackage{titlesec}
\\usepackage{hyperref}

% Formatting
\\pagestyle{empty}
\\setlist[itemize]{nosep, leftmargin=*}
\\titleformat{\\section}{\\large\\bfseries}{}{0em}{}[\\hrule]
\\titlespacing*{\\section}{0pt}{10pt}{6pt}

\\begin{document}

% HEADER
\\begin{center}
    {\\huge\\bfseries Your Name}\\\\[4pt]
    email@example.com $|$ (555) 123-4567 $|$ github.com/you $|$ linkedin.com/in/you
\\end{center}

% TECHNICAL SKILLS
\\section{Technical Skills}
\\textbf{Languages:} Python, JavaScript/TypeScript, Go, Rust, SQL\\\\
\\textbf{Backend:} Node.js, FastAPI, Django, PostgreSQL, Redis, Kafka\\\\
\\textbf{Frontend:} React, Next.js, Vue.js, Tailwind CSS\\\\
\\textbf{Infrastructure:} AWS, GCP, Docker, Kubernetes, Terraform, GitHub Actions

% EXPERIENCE
\\section{Experience}

\\textbf{Staff Software Engineer} $|$ Tech Company \\hfill 2022 -- Present
\\begin{itemize}
    \\item Architected event-driven system processing 1M+ events/day with 99.99\\% uptime
    \\item Reduced infrastructure costs by 40\\% through optimization and right-sizing
    \\item Led technical design reviews and established engineering best practices
\\end{itemize}

\\textbf{Senior Software Engineer} $|$ Startup Inc. \\hfill 2020 -- 2022
\\begin{itemize}
    \\item Built real-time collaboration features using WebSocket and CRDTs
    \\item Improved API response times by 60\\% through caching and query optimization
    \\item Implemented OAuth 2.0 and RBAC for enterprise customers
\\end{itemize}

\\textbf{Software Engineer} $|$ Agency Co. \\hfill 2018 -- 2020
\\begin{itemize}
    \\item Developed full-stack applications for Fortune 500 clients
    \\item Created automated testing suite with 90\\% code coverage
\\end{itemize}

% EDUCATION
\\section{Education}
\\textbf{M.S. Computer Science} $|$ Stanford University \\hfill 2018\\\\
\\textbf{B.S. Computer Science} $|$ UC Berkeley \\hfill 2016

% PROJECTS
\\section{Projects}
\\textbf{Open Source CLI Tool} -- Go-based tool with 2k+ GitHub stars\\\\
\\textbf{Real-time Analytics Dashboard} -- Built with Next.js, deployed on Vercel

\\end{document}`,
  },
  {
    id: "executive-bold",
    name: "Executive Bold",
    description: "A commanding design for leadership and executive positions. Strong visual hierarchy.",
    preview: "/templates/executive-bold.png",
    category: "professional",
    atsOptimized: true,
    latex: `\\documentclass[11pt,a4paper]{article}
\\usepackage[margin=0.75in]{geometry}
\\usepackage{enumitem}
\\usepackage{titlesec}
\\usepackage{hyperref}
\\usepackage{xcolor}

% Colors
\\definecolor{navy}{RGB}{30, 41, 59}
\\definecolor{gold}{RGB}{180, 83, 9}

% Formatting
\\pagestyle{empty}
\\setlist[itemize]{nosep, leftmargin=*}
\\titleformat{\\section}{\\large\\bfseries\\color{navy}}{}{0em}{\\MakeUppercase}
\\titlespacing*{\\section}{0pt}{14pt}{8pt}

\\begin{document}

% HEADER
\\begin{center}
    {\\Huge\\bfseries\\color{navy} YOUR NAME}\\\\[6pt]
    {\\large\\color{gold}\\textit{Executive Leader \\& Strategist}}\\\\[8pt]
    email@example.com $|$ (555) 123-4567 $|$ LinkedIn
\\end{center}

\\vspace{4pt}
\\hrule
\\vspace{12pt}

% EXECUTIVE SUMMARY
\\section{Executive Summary}
Visionary technology executive with 15+ years driving digital transformation and organizational growth. Track record of scaling teams from 10 to 200+ engineers while maintaining engineering excellence. MBA with deep technical background.

% LEADERSHIP EXPERIENCE
\\section{Leadership Experience}

{\\large\\bfseries VP of Engineering} \\hfill 2020 -- Present\\\\
{\\textit{Enterprise Tech Corp.}} \\hfill {San Francisco, CA}
\\begin{itemize}
    \\item Grew engineering organization from 50 to 200+ across 5 global offices
    \\item Delivered \\$50M product line from concept to market in 18 months
    \\item Implemented OKR framework resulting in 40\\% improvement in delivery velocity
    \\item Reduced annual infrastructure spend by \\$3M through cloud optimization
\\end{itemize}

\\vspace{10pt}
{\\large\\bfseries Director of Engineering} \\hfill 2016 -- 2020\\\\
{\\textit{Growth Startup Inc.}} \\hfill {New York, NY}
\\begin{itemize}
    \\item Led platform team through Series B to Series D (\\$200M total funding)
    \\item Architected system scaling from 100K to 10M monthly active users
    \\item Established engineering culture focused on ownership and impact
\\end{itemize}

% EDUCATION
\\section{Education}
{\\bfseries MBA} $|$ Harvard Business School \\hfill 2016\\\\
{\\bfseries M.S. Computer Science} $|$ MIT \\hfill 2010\\\\
{\\bfseries B.S. Computer Science} $|$ Stanford University \\hfill 2008

% BOARD & ADVISORY
\\section{Board \\& Advisory Roles}
\\textbf{Board Member} -- TechNonprofit.org (2022 -- Present)\\\\
\\textbf{Advisor} -- Early Stage Venture Fund (2021 -- Present)

\\end{document}`,
  },
];

export const getTemplateById = (id: string): ResumeTemplate | undefined => {
  return templates.find((t) => t.id === id);
};

export const getTemplatesByCategory = (category: ResumeTemplate["category"]): ResumeTemplate[] => {
  return templates.filter((t) => t.category === category);
};
