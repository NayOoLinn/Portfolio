import React from 'react';
import { 
  personalInfo, experiences, personalProject, skillsData, 
  educationData, spokenLanguages, competitions 
} from '../cvData';
import { SimulatorType } from '../types';
import { useTheme } from '../ThemeContext';
import { 
  Mail, Phone, Linkedin, MapPin, Briefcase, Calendar, 
  Layers, Hammer, GraduationCap, Award, Globe, Play, ExternalLink
} from 'lucide-react';

interface CVSectionProps {
  activeSimulator: SimulatorType;
  setActiveSimulator: (type: SimulatorType) => void;
  onBootSimulator: (type: SimulatorType) => void;
}

export default function CVSection({ activeSimulator, setActiveSimulator, onBootSimulator }: CVSectionProps) {
  const { activeTheme } = useTheme();
  
  return (
    <div className="space-y-12 pr-0 md:pr-4 transition-all duration-300">
      
      {/* PROFESSIONAL TITLE / AVATAR & CONTACTS CARD */}
      <section id="about" className="space-y-6">
        <div className="flex flex-col sm:flex-row gap-6 items-center sm:items-start text-center sm:text-left">
          
          {/* Stylized Modern Editorial Avatar Badge */}
          <div className="relative shrink-0">
            <div className={`w-24 h-24 ${activeTheme.avatarBg} border ${activeTheme.avatarBorder} flex flex-col items-center justify-center ${activeTheme.avatarText} relative overflow-hidden ${activeTheme.rounded} ${activeTheme.shadow} transition-all duration-300`}>
              <span className="text-4xl mb-2">👨‍💻</span>
              <div className={`absolute bottom-0 left-0 right-0 ${activeTheme.avatarBadge} py-1 text-center text-[7px] font-mono tracking-widest ${activeTheme.avatarBadgeText} font-bold uppercase`}>
                SWIFT / FLUTTER
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <div>
              <h1 className={`text-4xl ${activeTheme.fontTitle} font-extrabold tracking-tight ${activeTheme.text} transition-colors duration-300`}>
                {personalInfo.name}
              </h1>
              <p className={`text-xs font-bold ${activeTheme.accentText} tracking-widest font-mono uppercase mt-1`}>
                {personalInfo.title}
              </p>
            </div>

            <p className={`text-xs ${activeTheme.textMuted} flex items-center gap-1.5 justify-center sm:justify-start font-medium`}>
              <MapPin size={12} className={activeTheme.text} />
              <span>{personalInfo.location}</span>
            </p>

            {/* Quick Contacts List */}
            <div className={`flex flex-wrap gap-3 justify-center sm:justify-start text-xs font-semibold pt-1 ${activeTheme.textMuted}`}>
              <a 
                href={`mailto:${personalInfo.email}`} 
                className="flex items-center gap-1 hover:text-current transition-colors"
              >
                <Mail size={12} className="opacity-60" />
                <span>{personalInfo.email}</span>
              </a>

              <a 
                href={`tel:${personalInfo.phone.replace(/\s+/g, '')}`} 
                className="flex items-center gap-1 hover:text-current transition-colors"
              >
                <Phone size={12} className="opacity-60" />
                <span>{personalInfo.phone}</span>
              </a>

              <a 
                href={personalInfo.linkedin} 
                target="_blank" 
                rel="noreferrer" 
                className="flex items-center gap-1 hover:text-current transition-colors"
              >
                <Linkedin size={12} className="opacity-60" />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>
        </div>

        {/* PROFILE OVERVIEW EXCERPT */}
        <div className={`${activeTheme.cardBg} border ${activeTheme.cardBorder} ${activeTheme.rounded} ${activeTheme.shadow} p-6 space-y-3 relative overflow-hidden transition-all duration-300`}>
          <div className={`absolute top-0 right-0 w-24 h-24 ${activeTheme.accentBg} opacity-20 rounded-full blur-2xl`} />
          <h3 className={`text-[10px] uppercase font-bold tracking-widest ${activeTheme.textMutedMore} font-mono`}>Biography</h3>
          <p className={`text-sm ${activeTheme.text} leading-relaxed ${activeTheme.fontTitle === 'font-serif' ? 'font-serif italic' : 'font-sans'} transition-colors duration-300`}>
            {personalInfo.about}
          </p>
        </div>
      </section>

      {/* DETAILED TECHNICAL SKILLS MATRIX */}
      <section id="skills" className="space-y-4">
        <span className={`text-6xl ${activeTheme.fontTitle} leading-none block ${activeTheme.numberColor} mb-[-12px] transition-all`}>01</span>
        <h2 className={`text-xl ${activeTheme.fontTitle} font-bold tracking-tight ${activeTheme.text} border-b ${activeTheme.divider} pb-2 flex items-center gap-2 transition-all`}>
          <Hammer size={18} className={activeTheme.text} />
          <span>Core Engineering Skills</span>
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {skillsData.map((group) => (
            <div key={group.category} className={`${activeTheme.cardBg} border ${activeTheme.cardBorder} ${activeTheme.rounded} ${activeTheme.shadow} p-4 space-y-2.5 transition-all duration-300`}>
              <h3 className={`text-[10px] uppercase font-bold tracking-widest ${activeTheme.text} font-mono`}>
                {group.category}
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {group.skills.map((skill) => (
                  <span 
                    key={skill}
                    className={`text-[10px] ${activeTheme.badgeBg} ${activeTheme.textMuted} font-bold px-2.5 py-1 border ${activeTheme.cardBorder} ${activeTheme.rounded} transition-all duration-300`}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* TIMELINE WORK EXPERIENCE */}
      <section id="experience" className="space-y-6">
        <span className={`text-6xl ${activeTheme.fontTitle} leading-none block ${activeTheme.numberColor} mb-[-12px] transition-all`}>02</span>
        <h2 className={`text-xl ${activeTheme.fontTitle} font-bold tracking-tight ${activeTheme.text} border-b ${activeTheme.divider} pb-2 flex items-center gap-2 transition-all`}>
          <Briefcase size={18} className={activeTheme.text} />
          <span>Professional Experience</span>
        </h2>

        <div className={`space-y-8 relative before:absolute before:left-3 before:top-2 before:bottom-2 before:w-[1px] before:${activeTheme.divider.replace('border-b', 'bg')}`}>
          {experiences.map((exp) => (
            <div key={exp.id} className="relative pl-7 space-y-4 group">
              {/* Timeline Indicator Dot */}
              <div className={`absolute left-1.5 top-1.5 w-3 h-3 ${activeTheme.rounded === 'rounded-none' ? 'rounded-none' : 'rounded-full'} ${activeTheme.bg} border-2 ${activeTheme.cardBorder} group-hover:border-current transition-all duration-300 z-10`} />

              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                <div>
                  <h3 className={`text-base ${activeTheme.fontTitle} font-extrabold ${activeTheme.text}`}>{exp.role}</h3>
                  <p className={`text-xs ${activeTheme.textMuted} font-medium`}>
                    <span className={`font-bold ${activeTheme.text}`}>{exp.company}</span> • {exp.location}
                  </p>
                </div>
                <div className={`text-[10px] ${activeTheme.text} font-mono font-bold flex items-center gap-1.5 ${activeTheme.cardBg} border ${activeTheme.cardBorder} px-2.5 py-0.5 ${activeTheme.rounded} w-max ${activeTheme.shadow} transition-all duration-300`}>
                  <Calendar size={10} className={activeTheme.text} />
                  <span>{exp.period}</span>
                </div>
              </div>

              {/* Company Project Cards */}
              <div className="space-y-4 pt-1">
                {exp.projects.map((proj) => (
                  <div 
                    key={proj.name} 
                    className={`${activeTheme.cardBg} border ${activeTheme.cardBorder} ${activeTheme.rounded} ${activeTheme.shadow} p-5 space-y-3 transition-all hover:border-current/20 duration-300`}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                      <div>
                        <h4 className={`text-sm ${activeTheme.fontTitle} font-bold ${activeTheme.text} flex items-center gap-1.5`}>
                          <span>{proj.name}</span>
                          {proj.link && (
                            <a 
                              href={proj.link} 
                              target="_blank" 
                              rel="noreferrer" 
                              title="View App Store Link"
                              className={`${activeTheme.textMutedMore} hover:text-current transition-colors`}
                            >
                              <ExternalLink size={10} />
                            </a>
                          )}
                        </h4>
                        <p className={`text-xs ${activeTheme.textMuted} mt-1 leading-relaxed ${activeTheme.fontTitle === 'font-serif' ? 'font-serif italic' : 'font-sans'}`}>{proj.description}</p>
                      </div>

                      {/* SIMULATOR BOOT LINK BUTTON */}
                      {proj.simulatorType && (
                        <button
                          onClick={() => onBootSimulator(proj.simulatorType!)}
                          className={`shrink-0 text-[10px] font-bold tracking-wider uppercase px-3 py-1.5 ${activeTheme.rounded} flex items-center gap-1.5 cursor-pointer transition-all border ${activeSimulator === proj.simulatorType ? activeTheme.primaryBtn : activeTheme.secondaryBtn}`}
                        >
                          <Play size={10} className={activeSimulator === proj.simulatorType ? 'fill-current' : 'fill-current opacity-75'} />
                          <span>{activeSimulator === proj.simulatorType ? 'Simulator Active' : 'Launch Demo'}</span>
                        </button>
                      )}
                    </div>

                    <ul className={`list-disc pl-4 space-y-1.5 text-xs ${activeTheme.textMuted} leading-relaxed`}>
                      {proj.details.map((detail, idx) => (
                        <li key={idx}><span>{detail}</span></li>
                      ))}
                    </ul>

                    {proj.notes && (
                      <p className={`text-[10px] ${activeTheme.text} italic ${activeTheme.fontTitle === 'font-serif' ? 'font-serif' : 'font-mono'} ${activeTheme.accentBg} border ${activeTheme.cardBorder} p-3 ${activeTheme.rounded}`}>
                        * Note: {proj.notes}
                      </p>
                    )}

                    {/* Tech Tags */}
                    <div className="flex flex-wrap gap-1.5 pt-1.5">
                      {proj.technologies.map(tech => (
                        <span key={tech} className={`text-[9px] ${activeTheme.badgeBg} ${activeTheme.textMutedMore} px-2 py-0.5 ${activeTheme.rounded} font-mono border ${activeTheme.cardBorder}`}>
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURED PERSONAL PROJECT */}
      <section id="projects" className="space-y-4">
        <span className={`text-6xl ${activeTheme.fontTitle} leading-none block ${activeTheme.numberColor} mb-[-12px] transition-all`}>03</span>
        <h2 className={`text-xl ${activeTheme.fontTitle} font-bold tracking-tight ${activeTheme.text} border-b ${activeTheme.divider} pb-2 flex items-center gap-2 transition-all`}>
          <Layers size={18} className={activeTheme.text} />
          <span>Featured Personal Project</span>
        </h2>

        <div className={`${activeTheme.cardBg} border ${activeTheme.cardBorder} ${activeTheme.rounded} ${activeTheme.shadow} p-6 space-y-4 relative overflow-hidden transition-all duration-300`}>
          <div className={`absolute top-0 right-0 w-32 h-32 ${activeTheme.accentBg} opacity-20 rounded-full blur-3xl -mr-10 -mt-10`} />
          
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 relative z-10">
            <div>
              <span className={`text-[8px] ${activeTheme.id === 'cosmic' ? 'bg-teal-500 text-black' : 'bg-[#2A3E36] text-white'} font-bold px-2 py-0.5 ${activeTheme.rounded} uppercase tracking-widest font-mono`}>
                Indie App Store Connect
              </span>
              <h3 className={`text-base ${activeTheme.fontTitle} font-extrabold ${activeTheme.text} mt-1.5 flex items-center gap-1.5`}>
                <span>{personalProject.name}</span>
                {personalProject.link && (
                  <a href={personalProject.link} target="_blank" rel="noreferrer" className={`${activeTheme.textMutedMore} hover:text-current transition-colors`}>
                    <ExternalLink size={10} />
                  </a>
                )}
              </h3>
            </div>

            <button
              onClick={() => onBootSimulator(personalProject.simulatorType)}
              className={`shrink-0 text-[10px] font-bold tracking-wider uppercase px-3 py-1.5 ${activeTheme.rounded} flex items-center gap-1.5 cursor-pointer transition-all border ${activeSimulator === personalProject.simulatorType ? activeTheme.primaryBtn : activeTheme.secondaryBtn}`}
            >
              <Play size={10} className={activeSimulator === personalProject.simulatorType ? 'fill-current' : 'fill-current opacity-75'} />
              <span>{activeSimulator === personalProject.simulatorType ? 'Simulator Active' : 'Launch Demo'}</span>
            </button>
          </div>

          <p className={`text-sm ${activeTheme.textMuted} leading-relaxed ${activeTheme.fontTitle === 'font-serif' ? 'font-serif italic' : 'font-sans'} relative z-10`}>
            {personalProject.description}
          </p>

          <ul className={`list-disc pl-4 space-y-1.5 text-xs ${activeTheme.textMuted} leading-relaxed relative z-10`}>
            {personalProject.details.map((detail, idx) => (
              <li key={idx}><span>{detail}</span></li>
            ))}
          </ul>

          <div className="flex flex-wrap gap-1.5 pt-1.5 relative z-10">
            {personalProject.technologies.map(tech => (
              <span key={tech} className={`text-[9px] ${activeTheme.badgeBg} ${activeTheme.textMutedMore} px-2.5 py-0.5 ${activeTheme.rounded} font-mono border ${activeTheme.cardBorder}`}>
                {tech}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* EDUCATION & ACADEMIC BACKDROP */}
      <section id="education" className="space-y-4">
        <span className={`text-6xl ${activeTheme.fontTitle} leading-none block ${activeTheme.numberColor} mb-[-12px] transition-all`}>04</span>
        <h2 className={`text-xl ${activeTheme.fontTitle} font-bold tracking-tight ${activeTheme.text} border-b ${activeTheme.divider} pb-2 flex items-center gap-2 transition-all`}>
          <GraduationCap size={18} className={activeTheme.text} />
          <span>Education & Credentials</span>
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {educationData.map((edu) => (
            <div key={edu.degree} className={`${activeTheme.cardBg} border ${activeTheme.cardBorder} p-5 ${activeTheme.rounded} ${activeTheme.shadow} space-y-2 transition-all duration-300`}>
              <span className={`text-[10px] font-bold font-mono ${activeTheme.textMutedMore} block`}>{edu.year}</span>
              <h3 className={`text-xs ${activeTheme.fontTitle} font-extrabold ${activeTheme.text} leading-tight line-clamp-2`}>{edu.degree}</h3>
              <p className={`text-[10px] ${activeTheme.textMuted} font-semibold`}>{edu.institution}</p>
            </div>
          ))}
        </div>
      </section>

      {/* COMPETITION & SPOKEN LANGUAGES */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
        {/* Spoken Languages */}
        <section className="space-y-3">
          <h3 className={`text-sm ${activeTheme.fontTitle} font-extrabold ${activeTheme.text} flex items-center gap-2`}>
            <Globe size={14} className={activeTheme.text} />
            <span>Spoken Languages</span>
          </h3>
          <div className={`${activeTheme.cardBg} border ${activeTheme.cardBorder} ${activeTheme.rounded} ${activeTheme.shadow} p-5 space-y-2.5 transition-all duration-300`}>
            {spokenLanguages.map(lang => (
              <div key={lang.language} className="flex justify-between items-center text-xs">
                <span className={`font-bold ${activeTheme.text}`}>{lang.language}</span>
                <span className={`text-[10px] font-mono ${activeTheme.textMuted} font-bold uppercase`}>{lang.proficiency}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Competitions */}
        <section className="space-y-3">
          <h3 className={`text-sm ${activeTheme.fontTitle} font-extrabold ${activeTheme.text} flex items-center gap-2`}>
            <Award size={14} className={activeTheme.text} />
            <span>Competition Milestones</span>
          </h3>
          <div className={`${activeTheme.cardBg} border ${activeTheme.cardBorder} ${activeTheme.rounded} ${activeTheme.shadow} p-5 space-y-2 transition-all duration-300`}>
            {competitions.map(comp => (
              <div key={comp.title} className="space-y-1">
                <h4 className={`text-xs ${activeTheme.fontTitle} font-extrabold ${activeTheme.text} leading-tight`}>{comp.title}</h4>
                <p className={`text-[10px] ${activeTheme.textMuted} font-medium leading-relaxed`}>{comp.details}</p>
              </div>
            ))}
          </div>
        </section>
      </div>

    </div>
  );
}
