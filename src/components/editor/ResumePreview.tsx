"use client";

import React from "react";
import type { ResumeData } from "@/lib/resume/types";
import styles from "./ResumePreview.module.scss";

interface ResumePreviewProps {
  data: ResumeData;
}

export const ResumePreview: React.FC<ResumePreviewProps> = ({ data }) => {
  return (
    <div className={styles.container}>
      <div className={styles.paper} data-resume-paper="true">
        {/* Header */}
        <header className={styles.header}>
          <h1 className={styles.name}>{data.contact.name || "Your Name"}</h1>
          <div className={styles.contactRow}>
            {[
              data.contact.email,
              data.contact.phone,
              data.contact.location,
            ].filter(Boolean).map((item, i, arr) => (
              <span key={i}>
                {item}
                {i < arr.length - 1 && <span className={styles.sep}>|</span>}
              </span>
            ))}
          </div>
          <div className={styles.contactRow}>
            {[
              data.contact.linkedin,
              data.contact.github,
              data.contact.website,
            ].filter(Boolean).map((item, i, arr) => (
              <span key={i}>
                {item}
                {i < arr.length - 1 && <span className={styles.sep}>|</span>}
              </span>
            ))}
          </div>
        </header>

        {/* Sections in order */}
        {data.sectionOrder.map((sectionId) => {
          const config = data.sectionConfigs[sectionId];
          if (!config?.visible) return null;

          switch (config.type) {
            case "header":
              return null; // Already rendered above

            case "summary":
              if (!data.summary) return null;
              return (
                <section key={sectionId} className={styles.section}>
                  <h2 className={styles.sectionTitle}>{config.title}</h2>
                  <p className={styles.summary}>{data.summary}</p>
                </section>
              );

            case "experience":
              if (data.experience.length === 0) return null;
              return (
                <section key={sectionId} className={styles.section}>
                  <h2 className={styles.sectionTitle}>{config.title}</h2>
                  {data.experience.map((exp) => (
                    <div key={exp.id} className={styles.entry}>
                      <div className={styles.entryHeader}>
                        <div className={styles.entryLeft}>
                          <span className={styles.entryTitle}>{exp.title}</span>
                          <span className={styles.entryCompany}> {exp.company}</span>
                        </div>
                        <div className={styles.entryRight}>
                          {exp.startDate} — {exp.current ? "Present" : exp.endDate}
                        </div>
                      </div>
                      <div className={styles.entrySubline}>
                        <span className={styles.entryLocation}>{exp.location}</span>
                      </div>
                      {exp.bullets.length > 0 && (
                        <ul className={styles.bullets}>
                          {exp.bullets.filter(b => b.trim()).map((bullet, i) => (
                            <li key={i}>{bullet}</li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ))}
                </section>
              );

            case "education":
              if (data.education.length === 0) return null;
              return (
                <section key={sectionId} className={styles.section}>
                  <h2 className={styles.sectionTitle}>{config.title}</h2>
                  {data.education.map((edu) => (
                    <div key={edu.id} className={styles.entry}>
                      <div className={styles.entryHeader}>
                        <div className={styles.entryLeft}>
                          <span className={styles.entryTitle}>{edu.degree}</span>
                          <span className={styles.entryCompany}> {edu.school}</span>
                        </div>
                        <div className={styles.entryRight}>
                          {edu.graduationDate}
                          {edu.gpa && <span className={styles.gpa}> | GPA: {edu.gpa}</span>}
                        </div>
                      </div>
                    </div>
                  ))}
                </section>
              );

            case "skills":
              if (data.skills.length === 0) return null;
              return (
                <section key={sectionId} className={styles.section}>
                  <h2 className={styles.sectionTitle}>{config.title}</h2>
                  {data.skills.map((category) => (
                    <div key={category.id} className={styles.skillRow}>
                      <span className={styles.skillCategory}>{category.name}:</span>
                      <span className={styles.skillList}>{category.skills.join(", ")}</span>
                    </div>
                  ))}
                </section>
              );

            case "projects":
              if (data.projects.length === 0) return null;
              return (
                <section key={sectionId} className={styles.section}>
                  <h2 className={styles.sectionTitle}>{config.title}</h2>
                  {data.projects.map((project) => (
                    <div key={project.id} className={styles.entry}>
                      <div className={styles.entryHeader}>
                        <div className={styles.entryLeft}>
                          <span className={styles.entryTitle}>{project.name}</span>
                          {project.description && (
                            <span className={styles.entryCompany}> — {project.description}</span>
                          )}
                        </div>
                        {project.date && (
                          <div className={styles.entryRight}>{project.date}</div>
                        )}
                      </div>
                      {project.technologies.length > 0 && (
                        <div className={styles.technologies}>
                          <em>Technologies:</em> {project.technologies.join(", ")}
                        </div>
                      )}
                      {project.bullets.length > 0 && (
                        <ul className={styles.bullets}>
                          {project.bullets.filter(b => b.trim()).map((bullet, i) => (
                            <li key={i}>{bullet}</li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ))}
                </section>
              );

            case "custom":
              const customSection = data.customSections.find(s => s.id === sectionId);
              if (!customSection || customSection.entries.length === 0) return null;
              return (
                <section key={sectionId} className={styles.section}>
                  <h2 className={styles.sectionTitle}>{config.title || customSection.name}</h2>
                  {customSection.entries.map((entry) => (
                    <div key={entry.id} className={styles.entry}>
                      <div className={styles.entryHeader}>
                        <div className={styles.entryLeft}>
                          <span className={styles.entryTitle}>{entry.title}</span>
                          {entry.subtitle && (
                            <span className={styles.entryCompany}> {entry.subtitle}</span>
                          )}
                        </div>
                        {entry.date && (
                          <div className={styles.entryRight}>{entry.date}</div>
                        )}
                      </div>
                      {entry.description && <p>{entry.description}</p>}
                      {entry.bullets.length > 0 && (
                        <ul className={styles.bullets}>
                          {entry.bullets.filter(b => b.trim()).map((bullet, i) => (
                            <li key={i}>{bullet}</li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ))}
                </section>
              );

            default:
              return null;
          }
        })}
      </div>
    </div>
  );
};
