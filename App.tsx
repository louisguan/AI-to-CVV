import React from 'react';
import { Mail, Phone, MapPin, GraduationCap, Award, FileText, Users, BookOpen, Briefcase, Coffee, ExternalLink } from 'lucide-react';
import { cvData } from './data';
import { SidebarSection } from './components/SidebarSection';
import { Section } from './components/Section';

const App: React.FC = () => {
  return (
    <div className="min-h-screen flex justify-center py-0 md:py-10">
      {/* A4 Container */}
      <div className="cv-container w-full md:w-[210mm] min-h-[297mm] bg-white shadow-2xl flex flex-col md:flex-row overflow-hidden print:w-full print:shadow-none print:min-h-0">
        
        {/* LEFT COLUMN (Dark Blue/Gray Sidebar) */}
        <div className="w-full md:w-[32%] bg-slate-800 text-white p-6 md:p-8 print:w-[30%] print:bg-slate-800 print:print-color-adjust-exact">
          {/* Profile Image Placeholder */}
          <div className="mb-8 flex justify-center">
            <div className="w-32 h-32 rounded-full bg-slate-600 border-4 border-slate-500 overflow-hidden flex items-center justify-center">
              <span className="text-4xl text-slate-400 font-bold">
                {cvData.personalInfo.name.charAt(0)}
              </span>
            </div>
          </div>

          {/* Contact Info */}
          <div className="mb-10 space-y-4 text-sm">
            <h1 className="text-2xl font-bold text-white mb-1 leading-tight">{cvData.personalInfo.name}</h1>
            <p className="text-blue-300 font-medium mb-6">{cvData.personalInfo.title}</p>
            
            <div className="flex items-start gap-3">
              <MapPin size={16} className="mt-1 text-blue-400 shrink-0" />
              <span className="text-gray-300 text-xs leading-relaxed">{cvData.personalInfo.address}</span>
            </div>
            <div className="flex items-center gap-3">
              <Mail size={16} className="text-blue-400 shrink-0" />
              <a href={`mailto:${cvData.personalInfo.email}`} className="text-gray-300 text-xs break-all hover:text-white">{cvData.personalInfo.email}</a>
            </div>
            <div className="flex items-center gap-3">
              <Phone size={16} className="text-blue-400 shrink-0" />
              <span className="text-gray-300 text-xs">{cvData.personalInfo.phone}</span>
            </div>
          </div>

          {/* Education */}
          <SidebarSection title="Education" icon={<GraduationCap size={16} />}>
            {cvData.education.map((edu, idx) => (
              <div key={idx}>
                <p className="text-white font-semibold">{edu.degree}</p>
                <p className="text-xs text-blue-200">{edu.year}</p>
                <p className="text-xs opacity-80">{edu.institution}</p>
                <p className="text-xs italic opacity-60 mt-0.5">{edu.department}</p>
              </div>
            ))}
          </SidebarSection>

          {/* Research Interests */}
          <SidebarSection title="Research Interests" icon={<BookOpen size={16} />}>
            <ul className="list-disc list-inside space-y-1 marker:text-blue-400">
              {cvData.researchInterests.map((interest, idx) => (
                <li key={idx}>{interest}</li>
              ))}
            </ul>
          </SidebarSection>

          {/* Certificates */}
          <SidebarSection title="Certificates" icon={<Coffee size={16} />}>
            <ul className="space-y-2">
              {cvData.certificates.map((cert, idx) => (
                <li key={idx} className="leading-tight">{cert}</li>
              ))}
            </ul>
          </SidebarSection>

          {/* Professional Service */}
          <SidebarSection title="Professional Service" icon={<Users size={16} />}>
            <ul className="space-y-3">
              {cvData.professionalService.map((service, idx) => (
                <li key={idx} className="leading-snug text-xs">{service}</li>
              ))}
            </ul>
          </SidebarSection>
        </div>

        {/* RIGHT COLUMN (Main Content) */}
        <div className="w-full md:w-[68%] p-8 md:p-10 bg-white text-gray-800 print:w-[70%]">
          
          {/* Header Banner for print/desktop visual hierarchy in right col if needed, otherwise clean start */}
          <div className="mb-10 border-l-4 border-slate-800 pl-4">
            <h2 className="text-xl font-bold text-slate-800 uppercase tracking-widest">Curriculum Vitae</h2>
            <p className="text-gray-500 mt-1">{cvData.personalInfo.department}</p>
            <p className="text-gray-500 text-sm">{cvData.personalInfo.institution}</p>
          </div>

          {/* Positions */}
          <Section title="Academic & Professional Positions">
            <div className="space-y-4">
              {cvData.positions.map((pos, idx) => (
                <div key={idx} className="grid grid-cols-[1fr_auto] gap-4">
                  <div>
                    <h3 className="font-bold text-gray-900">{pos.title}</h3>
                    <p className="text-sm text-gray-600">{pos.institution}</p>
                  </div>
                  <span className="text-sm font-medium text-slate-500 bg-slate-50 px-2 py-1 rounded h-fit whitespace-nowrap">
                    {pos.period}
                  </span>
                </div>
              ))}
            </div>
          </Section>

          {/* Projects & Grants */}
          <Section title="Research Projects & Grants">
            <div className="space-y-5">
              {cvData.projectsAndGrants.map((proj, idx) => (
                <div key={idx} className="relative pl-4 border-l-2 border-slate-200">
                  <p className="text-xs font-bold text-blue-600 mb-0.5">{proj.year}</p>
                  <p className="font-semibold text-gray-800 leading-snug">{proj.title}</p>
                  <p className="text-sm text-gray-600 mt-1">
                    <span className="font-medium text-slate-700">{proj.role}</span>
                    {proj.meta && <span> • {proj.meta}</span>}
                  </p>
                </div>
              ))}
            </div>
          </Section>

           {/* Student Research Grants */}
           <Section title="Student Research Grants">
            <div className="space-y-4">
              {cvData.studentResearchGrants.map((grant, idx) => (
                <div key={idx}>
                   <p className="text-sm leading-relaxed">
                    <span className="font-bold text-gray-900 mr-2">{grant.year} –</span>
                    {grant.title}
                   </p>
                   <p className="text-xs text-slate-500 mt-0.5 font-mono">{grant.meta}</p>
                </div>
              ))}
            </div>
          </Section>

          {/* Publications - Journal */}
          <Section title="Publications (Journal Articles)">
             <ol className="list-decimal list-outside ml-4 space-y-3 text-sm text-gray-700">
              {cvData.publications.journalArticles.map((pub, idx) => (
                <li key={idx} className="pl-2">
                  <span>{pub.text}</span>
                  {pub.doi && (
                    <a href={pub.doi} target="_blank" rel="noreferrer" className="block text-blue-500 hover:underline text-xs mt-0.5 flex items-center gap-1">
                      <ExternalLink size={10} /> {pub.doi}
                    </a>
                  )}
                </li>
              ))}
             </ol>
          </Section>

          {/* Publications - Conference */}
          <Section title="Conference Papers">
             <ol className="list-decimal list-outside ml-4 space-y-3 text-sm text-gray-700">
              {cvData.publications.conferencePapers.map((pub, idx) => (
                <li key={idx} className="pl-2">
                  {pub.text}
                </li>
              ))}
             </ol>
          </Section>

          {/* Awards */}
          <Section title="Awards and Honors">
            <div className="overflow-hidden rounded-lg border border-gray-200">
              <table className="w-full text-sm text-left text-gray-600">
                <thead className="bg-slate-50 text-xs uppercase text-slate-700">
                  <tr>
                    <th className="px-4 py-3">Award</th>
                    <th className="px-4 py-3">Organization</th>
                    <th className="px-4 py-3 text-right">Year</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {cvData.awards.map((award, idx) => (
                    <tr key={idx} className="hover:bg-gray-50">
                      <td className="px-4 py-3 font-medium text-gray-900">{award.title}</td>
                      <td className="px-4 py-3">{award.organization}</td>
                      <td className="px-4 py-3 text-right font-mono text-slate-500">{award.year}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Section>

          {/* Student Achievements */}
          <Section title="Student Achievements Under My Supervision">
            <ul className="space-y-2 text-sm">
              {cvData.studentAchievements.map((item, idx) => (
                <li key={idx} className="flex gap-2">
                  <span className="text-blue-500 mt-1.5">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Section>

          {/* References */}
          <Section title="References">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {cvData.references.map((ref, idx) => (
                <div key={idx} className="p-4 bg-slate-50 rounded-lg border border-slate-100">
                  <h3 className="font-bold text-slate-800">{ref.name}</h3>
                  <p className="text-xs text-gray-600 mt-1 h-8 leading-tight mb-2">{ref.title}</p>
                  <p className="text-xs font-medium text-slate-500 mb-1">{ref.institution}</p>
                  <a href={`mailto:${ref.email}`} className="text-xs text-blue-600 hover:underline">{ref.email}</a>
                </div>
              ))}
            </div>
          </Section>

        </div>
      </div>

      {/* Floating Print Button */}
      <button 
        onClick={() => window.print()}
        className="fixed bottom-8 right-8 bg-blue-600 hover:bg-blue-700 text-white p-4 rounded-full shadow-lg print:hidden transition-all z-50"
        title="Print CV"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="6 9 6 2 18 2 18 9"></polyline>
          <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"></path>
          <rect x="6" y="14" width="12" height="8"></rect>
        </svg>
      </button>
    </div>
  );
};

export default App;