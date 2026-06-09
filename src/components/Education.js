import React from 'react';
import { BookOpen, Award } from 'lucide-react';

function Education() {
  const education = [
    {
      degree: 'Bachelor of Technology / Bachelor of Science',
      institution: 'Your University Name',
      field: 'Computer Science',
      year: '2022 - Present (Expected 2025)',
      gpa: 'CGPA: Update with your GPA',
      highlights: ['Relevant coursework', 'Academic achievements', 'Certifications']
    }
  ];

  const certifications = [
    {
      name: 'Add your certification',
      issuer: 'Issuing Organization',
      date: 'YYYY'
    },
    {
      name: 'Another certification',
      issuer: 'Organization',
      date: 'YYYY'
    }
  ];

  return (
    <section id="education" className="education">
      <div className="container">
        <h2>Education</h2>
        
        <div className="education-section">
          <h3>
            <BookOpen size={20} /> Degree
          </h3>
          <div className="education-content">
            {education.map((edu, index) => (
              <div key={index} className="education-item">
                <div className="edu-header">
                  <h4>{edu.degree}</h4>
                  <span className="year">{edu.year}</span>
                </div>
                <p className="institution">{edu.institution} - {edu.field}</p>
                <p className="gpa">{edu.gpa}</p>
                <ul className="highlights">
                  {edu.highlights.map((highlight, idx) => (
                    <li key={idx}>{highlight}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="education-section">
          <h3>
            <Award size={20} /> Certifications
          </h3>
          <div className="certifications-grid">
            {certifications.map((cert, index) => (
              <div key={index} className="cert-card">
                <h4>{cert.name}</h4>
                <p className="issuer">{cert.issuer}</p>
                <span className="cert-date">{cert.date}</span>
              </div>
            ))}
          </div>
          <p className="note">Update education and certifications with your actual details in Education.js!</p>
        </div>
      </div>
    </section>
  );
}

export default Education;
