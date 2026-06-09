import React from 'react';
import { Calendar, Briefcase } from 'lucide-react';

function Experience() {
  const experiences = [
    {
      role: 'Your Role Here',
      company: 'Company Name',
      period: 'YYYY - Present',
      description: 'Add your work experience details here. Include your responsibilities and achievements.'
    },
    {
      role: 'Previous Role',
      company: 'Previous Company',
      period: 'YYYY - YYYY',
      description: 'Describe your experience, key projects, and what you learned during this period.'
    },
    {
      role: 'Internship Role',
      company: 'Company',
      period: 'YYYY - YYYY',
      description: 'Include any internships or project-based experience.'
    }
  ];

  return (
    <section id="experience" className="experience">
      <div className="container">
        <h2>Experience</h2>
        <div className="timeline">
          {experiences.map((exp, index) => (
            <div key={index} className="timeline-item">
              <div className="timeline-marker">
                <Briefcase size={20} />
              </div>
              <div className="timeline-content">
                <div className="exp-header">
                  <h3>{exp.role}</h3>
                  <div className="exp-meta">
                    <span className="company">{exp.company}</span>
                    <span className="period">
                      <Calendar size={14} /> {exp.period}
                    </span>
                  </div>
                </div>
                <p>{exp.description}</p>
              </div>
            </div>
          ))}
        </div>
        <p className="note">Update the experiences array in Experience.js with your actual work experience!</p>
      </div>
    </section>
  );
}

export default Experience;
