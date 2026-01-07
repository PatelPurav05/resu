"use client";

import React, { useState, useRef, useCallback, useEffect } from "react";
import { 
  ResumeData, 
  ExperienceEntry, 
  EducationEntry, 
  SkillCategory, 
  ProjectEntry,
  SectionConfig,
  CustomSection,
  CustomSectionEntry,
  generateId,
} from "@/lib/resume/types";
import { IconButton } from "@/components/ui";
import { 
  PlusIcon, 
  CloseIcon, 
  SettingsIcon,
  ChevronUpIcon,
  ChevronDownIcon,
  MenuIcon,
  EyeIcon,
} from "@/components/icons";
import styles from "./DocumentEditor.module.scss";

interface DocumentEditorProps {
  data: ResumeData;
  onChange: (data: ResumeData) => void;
}

// Editable field component
const EditableField: React.FC<{
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  className?: string;
  multiline?: boolean;
  as?: "h1" | "h2" | "h3" | "p" | "span" | "li";
}> = ({ value, onChange, placeholder, className, multiline = false, as = "span" }) => {
  const ref = useRef<HTMLElement>(null);

  const handleInput = useCallback(() => {
    if (ref.current) {
      onChange(ref.current.textContent || "");
    }
  }, [onChange]);

  const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (!multiline && e.key === "Enter") {
      e.preventDefault();
    }
  }, [multiline]);

  useEffect(() => {
    if (ref.current && ref.current.textContent !== value) {
      ref.current.textContent = value;
    }
  }, [value]);

  const Tag = as;

  return React.createElement(Tag, {
    ref,
    className: `${styles.editable} ${className || ""} ${!value ? styles.empty : ""}`,
    contentEditable: true,
    suppressContentEditableWarning: true,
    onInput: handleInput,
    onKeyDown: handleKeyDown,
    "data-placeholder": placeholder,
  });
};

// Bullet list component
const BulletList: React.FC<{
  items: string[];
  onChange: (items: string[]) => void;
  placeholder?: string;
}> = ({ items, onChange, placeholder = "Add achievement or responsibility..." }) => {
  const addBullet = () => {
    onChange([...items, ""]);
  };

  const updateBullet = (index: number, value: string) => {
    const newItems = [...items];
    newItems[index] = value;
    onChange(newItems);
  };

  const removeBullet = (index: number) => {
    onChange(items.filter((_, i) => i !== index));
  };

  return (
    <ul className={styles.bulletList}>
      {items.map((item, index) => (
        <li key={index} className={styles.bulletItem}>
          <EditableField
            value={item}
            onChange={(value) => updateBullet(index, value)}
            placeholder={placeholder}
            as="span"
          />
          {items.length > 1 && (
            <button 
              className={styles.removeBullet} 
              onClick={() => removeBullet(index)}
              tabIndex={-1}
            >
              <CloseIcon width={12} height={12} />
            </button>
          )}
        </li>
      ))}
      <li className={styles.addBullet}>
        <button onClick={addBullet}>
          <PlusIcon width={14} height={14} />
          <span>Add bullet</span>
        </button>
      </li>
    </ul>
  );
};

// Section header with controls
const SectionHeader: React.FC<{
  title: string;
  sectionId: string;
  canMoveUp: boolean;
  canMoveDown: boolean;
  onMoveUp: () => void;
  onMoveDown: () => void;
  onToggleVisibility: () => void;
  onOpenSettings: () => void;
  visible: boolean;
}> = ({ title, canMoveUp, canMoveDown, onMoveUp, onMoveDown, onToggleVisibility, onOpenSettings, visible }) => {
  return (
    <div className={styles.sectionHeader}>
      <div className={styles.sectionControls}>
        <button 
          className={styles.dragHandle} 
          title="Drag to reorder"
        >
          <MenuIcon width={14} height={14} />
        </button>
        <button 
          className={styles.moveBtn} 
          onClick={onMoveUp} 
          disabled={!canMoveUp}
          title="Move up"
        >
          <ChevronUpIcon width={14} height={14} />
        </button>
        <button 
          className={styles.moveBtn} 
          onClick={onMoveDown} 
          disabled={!canMoveDown}
          title="Move down"
        >
          <ChevronDownIcon width={14} height={14} />
        </button>
      </div>
      <h2 className={styles.sectionTitle}>{title}</h2>
      <div className={styles.sectionActions}>
        <button 
          className={`${styles.actionBtn} ${!visible ? styles.inactive : ""}`}
          onClick={onToggleVisibility}
          title={visible ? "Hide section" : "Show section"}
        >
          <EyeIcon width={14} height={14} />
        </button>
        <button 
          className={styles.actionBtn}
          onClick={onOpenSettings}
          title="Section settings"
        >
          <SettingsIcon width={14} height={14} />
        </button>
      </div>
    </div>
  );
};

// Section settings modal
const SectionSettings: React.FC<{
  config: SectionConfig;
  onUpdate: (config: SectionConfig) => void;
  onClose: () => void;
}> = ({ config, onUpdate, onClose }) => {
  const layout = config.layout || {};

  return (
    <div className={styles.settingsOverlay} onClick={onClose}>
      <div className={styles.settingsModal} onClick={e => e.stopPropagation()}>
        <div className={styles.settingsHeader}>
          <h3>Section Settings: {config.title}</h3>
          <button onClick={onClose}><CloseIcon width={16} height={16} /></button>
        </div>
        <div className={styles.settingsBody}>
          <div className={styles.settingGroup}>
            <label>Section Title</label>
            <input
              type="text"
              value={config.title}
              onChange={(e) => onUpdate({ ...config, title: e.target.value })}
            />
          </div>

          {(config.type === "experience" || config.type === "education") && (
            <>
              <div className={styles.settingGroup}>
                <label>Date Position</label>
                <select
                  value={layout.datePosition || "right"}
                  onChange={(e) => onUpdate({
                    ...config,
                    layout: { ...layout, datePosition: e.target.value as any }
                  })}
                >
                  <option value="right">Right aligned</option>
                  <option value="below-title">Below title</option>
                  <option value="inline">Inline</option>
                </select>
              </div>
              <div className={styles.settingGroup}>
                <label>
                  <input
                    type="checkbox"
                    checked={layout.showLocation !== false}
                    onChange={(e) => onUpdate({
                      ...config,
                      layout: { ...layout, showLocation: e.target.checked }
                    })}
                  />
                  Show Location
                </label>
              </div>
            </>
          )}

          {config.type === "education" && (
            <div className={styles.settingGroup}>
              <label>GPA Position</label>
              <select
                value={layout.gpaPosition || "right"}
                onChange={(e) => onUpdate({
                  ...config,
                  layout: { ...layout, gpaPosition: e.target.value as any }
                })}
              >
                <option value="right">Right aligned</option>
                <option value="below">Below school</option>
                <option value="inline">Inline with school</option>
                <option value="hidden">Hidden</option>
              </select>
            </div>
          )}

          {(config.type === "experience" || config.type === "projects") && (
            <div className={styles.settingGroup}>
              <label>
                <input
                  type="checkbox"
                  checked={layout.showBullets !== false}
                  onChange={(e) => onUpdate({
                    ...config,
                    layout: { ...layout, showBullets: e.target.checked }
                  })}
                />
                Show Bullet Points
              </label>
            </div>
          )}

          <div className={styles.settingGroup}>
            <label>
              <input
                type="checkbox"
                checked={layout.compactMode || false}
                onChange={(e) => onUpdate({
                  ...config,
                  layout: { ...layout, compactMode: e.target.checked }
                })}
              />
              Compact Mode
            </label>
          </div>
        </div>
      </div>
    </div>
  );
};

export const DocumentEditor: React.FC<DocumentEditorProps> = ({ data, onChange }) => {
  const [activeSettings, setActiveSettings] = useState<string | null>(null);

  const updateContact = (field: keyof typeof data.contact, value: string) => {
    onChange({ ...data, contact: { ...data.contact, [field]: value } });
  };

  const updateSummary = (value: string) => {
    onChange({ ...data, summary: value });
  };

  const updateSectionConfig = (sectionId: string, config: SectionConfig) => {
    onChange({
      ...data,
      sectionConfigs: { ...data.sectionConfigs, [sectionId]: config }
    });
  };

  const moveSection = (sectionId: string, direction: "up" | "down") => {
    const currentIndex = data.sectionOrder.indexOf(sectionId);
    if (currentIndex === -1) return;

    const newIndex = direction === "up" ? currentIndex - 1 : currentIndex + 1;
    if (newIndex < 0 || newIndex >= data.sectionOrder.length) return;

    const newOrder = [...data.sectionOrder];
    [newOrder[currentIndex], newOrder[newIndex]] = [newOrder[newIndex], newOrder[currentIndex]];
    onChange({ ...data, sectionOrder: newOrder });
  };

  const toggleSectionVisibility = (sectionId: string) => {
    const config = data.sectionConfigs[sectionId];
    if (config) {
      updateSectionConfig(sectionId, { ...config, visible: !config.visible });
    }
  };

  // Experience handlers
  const addExperience = () => {
    const newExp: ExperienceEntry = {
      id: generateId(),
      company: "",
      title: "",
      location: "",
      startDate: "",
      endDate: "",
      current: false,
      bullets: [""],
    };
    onChange({ ...data, experience: [...data.experience, newExp] });
  };

  const updateExperience = (id: string, field: keyof ExperienceEntry, value: unknown) => {
    onChange({
      ...data,
      experience: data.experience.map((exp) =>
        exp.id === id ? { ...exp, [field]: value } : exp
      ),
    });
  };

  const removeExperience = (id: string) => {
    onChange({ ...data, experience: data.experience.filter((e) => e.id !== id) });
  };

  // Education handlers
  const addEducation = () => {
    const newEdu: EducationEntry = {
      id: generateId(),
      school: "",
      degree: "",
      graduationDate: "",
    };
    onChange({ ...data, education: [...data.education, newEdu] });
  };

  const updateEducation = (id: string, field: keyof EducationEntry, value: unknown) => {
    onChange({
      ...data,
      education: data.education.map((edu) =>
        edu.id === id ? { ...edu, [field]: value } : edu
      ),
    });
  };

  const removeEducation = (id: string) => {
    onChange({ ...data, education: data.education.filter((e) => e.id !== id) });
  };

  // Skills handlers
  const addSkillCategory = () => {
    const newCat: SkillCategory = {
      id: generateId(),
      name: "",
      skills: [],
    };
    onChange({ ...data, skills: [...data.skills, newCat] });
  };

  const updateSkillCategory = (id: string, field: keyof SkillCategory, value: unknown) => {
    onChange({
      ...data,
      skills: data.skills.map((cat) =>
        cat.id === id ? { ...cat, [field]: value } : cat
      ),
    });
  };

  const removeSkillCategory = (id: string) => {
    onChange({ ...data, skills: data.skills.filter((s) => s.id !== id) });
  };

  // Project handlers
  const addProject = () => {
    const newProj: ProjectEntry = {
      id: generateId(),
      name: "",
      technologies: [],
      bullets: [""],
    };
    onChange({ ...data, projects: [...data.projects, newProj] });
  };

  const updateProject = (id: string, field: keyof ProjectEntry, value: unknown) => {
    onChange({
      ...data,
      projects: data.projects.map((proj) =>
        proj.id === id ? { ...proj, [field]: value } : proj
      ),
    });
  };

  const removeProject = (id: string) => {
    onChange({ ...data, projects: data.projects.filter((p) => p.id !== id) });
  };

  // Add custom section
  const addCustomSection = () => {
    const id = generateId();
    const newSection: CustomSection = {
      id,
      name: "Custom Section",
      entries: [],
    };
    const newConfig: SectionConfig = {
      id,
      type: "custom",
      title: "Custom Section",
      visible: true,
      order: data.sectionOrder.length,
    };
    onChange({
      ...data,
      customSections: [...data.customSections, newSection],
      sectionOrder: [...data.sectionOrder, id],
      sectionConfigs: { ...data.sectionConfigs, [id]: newConfig },
    });
  };

  // Custom entry handlers
  const addCustomEntry = (sectionId: string) => {
    const newEntry: CustomSectionEntry = {
      id: generateId(),
      title: "",
      bullets: [""],
    };
    onChange({
      ...data,
      customSections: data.customSections.map(section =>
        section.id === sectionId
          ? { ...section, entries: [...section.entries, newEntry] }
          : section
      ),
    });
  };

  const updateCustomEntry = (sectionId: string, entryId: string, field: keyof CustomSectionEntry, value: unknown) => {
    onChange({
      ...data,
      customSections: data.customSections.map(section =>
        section.id === sectionId
          ? {
              ...section,
              entries: section.entries.map(entry =>
                entry.id === entryId ? { ...entry, [field]: value } : entry
              ),
            }
          : section
      ),
    });
  };

  const removeCustomEntry = (sectionId: string, entryId: string) => {
    onChange({
      ...data,
      customSections: data.customSections.map(section =>
        section.id === sectionId
          ? { ...section, entries: section.entries.filter(e => e.id !== entryId) }
          : section
      ),
    });
  };

  // Render section based on type
  const renderSection = (sectionId: string, index: number) => {
    const config = data.sectionConfigs[sectionId];
    if (!config) return null;

    const canMoveUp = index > 0;
    const canMoveDown = index < data.sectionOrder.length - 1;

    const sectionProps = {
      title: config.title,
      sectionId,
      canMoveUp,
      canMoveDown,
      onMoveUp: () => moveSection(sectionId, "up"),
      onMoveDown: () => moveSection(sectionId, "down"),
      onToggleVisibility: () => toggleSectionVisibility(sectionId),
      onOpenSettings: () => setActiveSettings(sectionId),
      visible: config.visible,
    };

    switch (config.type) {
      case "header":
        return (
          <header key={sectionId} className={styles.header}>
            <EditableField
              value={data.contact.name}
              onChange={(v) => updateContact("name", v)}
              placeholder="Your Name"
              as="h1"
              className={styles.name}
            />
            <div className={styles.contactRow}>
              <EditableField
                value={data.contact.email}
                onChange={(v) => updateContact("email", v)}
                placeholder="email@example.com"
              />
              <span className={styles.separator}>|</span>
              <EditableField
                value={data.contact.phone || ""}
                onChange={(v) => updateContact("phone", v)}
                placeholder="(555) 123-4567"
              />
              <span className={styles.separator}>|</span>
              <EditableField
                value={data.contact.location || ""}
                onChange={(v) => updateContact("location", v)}
                placeholder="City, State"
              />
            </div>
            <div className={styles.contactRow}>
              <EditableField
                value={data.contact.linkedin || ""}
                onChange={(v) => updateContact("linkedin", v)}
                placeholder="linkedin.com/in/you"
              />
              <span className={styles.separator}>|</span>
              <EditableField
                value={data.contact.github || ""}
                onChange={(v) => updateContact("github", v)}
                placeholder="github.com/you"
              />
              {data.contact.website && (
                <>
                  <span className={styles.separator}>|</span>
                  <EditableField
                    value={data.contact.website}
                    onChange={(v) => updateContact("website", v)}
                    placeholder="yourwebsite.com"
                  />
                </>
              )}
            </div>
          </header>
        );

      case "summary":
        return (
          <section key={sectionId} className={`${styles.section} ${!config.visible ? styles.hidden : ""}`}>
            <SectionHeader {...sectionProps} />
            <EditableField
              value={data.summary || ""}
              onChange={updateSummary}
              placeholder="Write a brief professional summary..."
              as="p"
              multiline
              className={styles.summary}
            />
          </section>
        );

      case "experience":
        return (
          <section key={sectionId} className={`${styles.section} ${!config.visible ? styles.hidden : ""}`}>
            <SectionHeader {...sectionProps} />
            {data.experience.map((exp) => (
              <div key={exp.id} className={styles.entry}>
                <button 
                  className={styles.removeEntry}
                  onClick={() => removeExperience(exp.id)}
                >
                  <CloseIcon width={14} height={14} />
                </button>
                <div className={styles.entryHeader}>
                  <div className={styles.entryLeft}>
                    <EditableField
                      value={exp.title}
                      onChange={(v) => updateExperience(exp.id, "title", v)}
                      placeholder="Job Title"
                      as="h3"
                      className={styles.entryTitle}
                    />
                    <EditableField
                      value={exp.company}
                      onChange={(v) => updateExperience(exp.id, "company", v)}
                      placeholder="Company Name"
                      className={styles.entrySubtitle}
                    />
                  </div>
                  <div className={styles.entryRight}>
                    <div className={styles.dateRange}>
                      <EditableField
                        value={exp.startDate}
                        onChange={(v) => updateExperience(exp.id, "startDate", v)}
                        placeholder="Start"
                      />
                      <span> — </span>
                      <EditableField
                        value={exp.current ? "Present" : exp.endDate}
                        onChange={(v) => updateExperience(exp.id, "endDate", v)}
                        placeholder="End"
                      />
                    </div>
                    <EditableField
                      value={exp.location}
                      onChange={(v) => updateExperience(exp.id, "location", v)}
                      placeholder="Location"
                      className={styles.entryLocation}
                    />
                  </div>
                </div>
                <BulletList
                  items={exp.bullets}
                  onChange={(bullets) => updateExperience(exp.id, "bullets", bullets)}
                />
              </div>
            ))}
            <button className={styles.addEntry} onClick={addExperience}>
              <PlusIcon width={16} height={16} />
              <span>Add Experience</span>
            </button>
          </section>
        );

      case "education":
        const eduLayout = config.layout || {};
        return (
          <section key={sectionId} className={`${styles.section} ${!config.visible ? styles.hidden : ""}`}>
            <SectionHeader {...sectionProps} />
            {data.education.map((edu) => (
              <div key={edu.id} className={styles.entry}>
                <button 
                  className={styles.removeEntry}
                  onClick={() => removeEducation(edu.id)}
                >
                  <CloseIcon width={14} height={14} />
                </button>
                <div className={styles.entryHeader}>
                  <div className={styles.entryLeft}>
                    <EditableField
                      value={edu.degree}
                      onChange={(v) => updateEducation(edu.id, "degree", v)}
                      placeholder="Degree"
                      as="h3"
                      className={styles.entryTitle}
                    />
                    <div className={styles.schoolRow}>
                      <EditableField
                        value={edu.school}
                        onChange={(v) => updateEducation(edu.id, "school", v)}
                        placeholder="School Name"
                        className={styles.entrySubtitle}
                      />
                      {eduLayout.gpaPosition === "inline" && (
                        <>
                          <span className={styles.separator}>|</span>
                          <span>GPA: </span>
                          <EditableField
                            value={edu.gpa || ""}
                            onChange={(v) => updateEducation(edu.id, "gpa", v)}
                            placeholder="3.8"
                          />
                        </>
                      )}
                    </div>
                  </div>
                  <div className={styles.entryRight}>
                    <EditableField
                      value={edu.graduationDate}
                      onChange={(v) => updateEducation(edu.id, "graduationDate", v)}
                      placeholder="Graduation Date"
                    />
                    {eduLayout.gpaPosition !== "inline" && eduLayout.gpaPosition !== "hidden" && (
                      <div className={styles.gpaRow}>
                        <span>GPA: </span>
                        <EditableField
                          value={edu.gpa || ""}
                          onChange={(v) => updateEducation(edu.id, "gpa", v)}
                          placeholder="3.8"
                        />
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
            <button className={styles.addEntry} onClick={addEducation}>
              <PlusIcon width={16} height={16} />
              <span>Add Education</span>
            </button>
          </section>
        );

      case "skills":
        return (
          <section key={sectionId} className={`${styles.section} ${!config.visible ? styles.hidden : ""}`}>
            <SectionHeader {...sectionProps} />
            {data.skills.map((category) => (
              <div key={category.id} className={styles.skillRow}>
                <button 
                  className={styles.removeEntry}
                  onClick={() => removeSkillCategory(category.id)}
                >
                  <CloseIcon width={14} height={14} />
                </button>
                <EditableField
                  value={category.name}
                  onChange={(v) => updateSkillCategory(category.id, "name", v)}
                  placeholder="Category"
                  className={styles.skillCategory}
                />
                <span>: </span>
                <EditableField
                  value={category.skills.join(", ")}
                  onChange={(v) => updateSkillCategory(category.id, "skills", v.split(",").map(s => s.trim()).filter(Boolean))}
                  placeholder="Skill 1, Skill 2, Skill 3..."
                  className={styles.skillList}
                />
              </div>
            ))}
            <button className={styles.addEntry} onClick={addSkillCategory}>
              <PlusIcon width={16} height={16} />
              <span>Add Skill Category</span>
            </button>
          </section>
        );

      case "projects":
        return (
          <section key={sectionId} className={`${styles.section} ${!config.visible ? styles.hidden : ""}`}>
            <SectionHeader {...sectionProps} />
            {data.projects.map((project) => (
              <div key={project.id} className={styles.entry}>
                <button 
                  className={styles.removeEntry}
                  onClick={() => removeProject(project.id)}
                >
                  <CloseIcon width={14} height={14} />
                </button>
                <div className={styles.entryHeader}>
                  <div className={styles.entryLeft}>
                    <EditableField
                      value={project.name}
                      onChange={(v) => updateProject(project.id, "name", v)}
                      placeholder="Project Name"
                      as="h3"
                      className={styles.entryTitle}
                    />
                    <EditableField
                      value={project.description || ""}
                      onChange={(v) => updateProject(project.id, "description", v)}
                      placeholder="Brief description"
                      className={styles.entrySubtitle}
                    />
                  </div>
                </div>
                <p className={styles.technologies}>
                  <em>Technologies: </em>
                  <EditableField
                    value={project.technologies.join(", ")}
                    onChange={(v) => updateProject(project.id, "technologies", v.split(",").map(s => s.trim()).filter(Boolean))}
                    placeholder="React, Node.js, PostgreSQL..."
                  />
                </p>
                <BulletList
                  items={project.bullets}
                  onChange={(bullets) => updateProject(project.id, "bullets", bullets)}
                  placeholder="Add project achievement..."
                />
              </div>
            ))}
            <button className={styles.addEntry} onClick={addProject}>
              <PlusIcon width={16} height={16} />
              <span>Add Project</span>
            </button>
          </section>
        );

      case "custom":
        const customSection = data.customSections.find(s => s.id === sectionId);
        if (!customSection) return null;
        
        return (
          <section key={sectionId} className={`${styles.section} ${!config.visible ? styles.hidden : ""}`}>
            <SectionHeader {...sectionProps} />
            {customSection.entries.map((entry) => (
              <div key={entry.id} className={styles.entry}>
                <button 
                  className={styles.removeEntry}
                  onClick={() => removeCustomEntry(sectionId, entry.id)}
                >
                  <CloseIcon width={14} height={14} />
                </button>
                <div className={styles.entryHeader}>
                  <div className={styles.entryLeft}>
                    <EditableField
                      value={entry.title}
                      onChange={(v) => updateCustomEntry(sectionId, entry.id, "title", v)}
                      placeholder="Entry Title"
                      as="h3"
                      className={styles.entryTitle}
                    />
                    <EditableField
                      value={entry.subtitle || ""}
                      onChange={(v) => updateCustomEntry(sectionId, entry.id, "subtitle", v)}
                      placeholder="Subtitle (optional)"
                      className={styles.entrySubtitle}
                    />
                  </div>
                  <div className={styles.entryRight}>
                    <EditableField
                      value={entry.date || ""}
                      onChange={(v) => updateCustomEntry(sectionId, entry.id, "date", v)}
                      placeholder="Date"
                    />
                  </div>
                </div>
                {entry.description !== undefined && (
                  <EditableField
                    value={entry.description || ""}
                    onChange={(v) => updateCustomEntry(sectionId, entry.id, "description", v)}
                    placeholder="Description (optional)"
                    as="p"
                    multiline
                  />
                )}
                <BulletList
                  items={entry.bullets}
                  onChange={(bullets) => updateCustomEntry(sectionId, entry.id, "bullets", bullets)}
                  placeholder="Add detail..."
                />
              </div>
            ))}
            <button className={styles.addEntry} onClick={() => addCustomEntry(sectionId)}>
              <PlusIcon width={16} height={16} />
              <span>Add Entry</span>
            </button>
          </section>
        );

      default:
        return null;
    }
  };

  return (
    <div className={styles.document}>
      <div className={styles.paper} data-resume-paper="true">
        {data.sectionOrder.map((sectionId, index) => renderSection(sectionId, index))}
        
        {/* Add section button */}
        <div className={styles.addSectionArea}>
          <button className={styles.addSection} onClick={addCustomSection}>
            <PlusIcon width={16} height={16} />
            <span>Add Custom Section</span>
          </button>
        </div>
      </div>

      {/* Section settings modal */}
      {activeSettings && data.sectionConfigs[activeSettings] && (
        <SectionSettings
          config={data.sectionConfigs[activeSettings]}
          onUpdate={(config) => updateSectionConfig(activeSettings, config)}
          onClose={() => setActiveSettings(null)}
        />
      )}
    </div>
  );
};
