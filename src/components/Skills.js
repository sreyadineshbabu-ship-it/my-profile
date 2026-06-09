import React from 'react';

function Skills() {
  const skillCategories = [
    {
      category: 'Frontend',
      skills: ['HTML/CSS', 'JavaScript', 'React', 'Responsive Design', 'UI/UX']
    },
    {
      category: 'Backend',
      skills: ['Node.js', 'Python', 'REST APIs', 'Database Design']
    },
    {
      category: 'Tools & Technologies',
      skills: ['Git/GitHub', 'VS Code', 'npm/yarn', 'DevTools', 'Webpack']
    },
    {
      category: 'Soft Skills',
      skills: ['Problem Solving', 'Team Collaboration', 'Communication', 'Project Management']
    }
  ];

  return (
    <section id="skills" className="skills">
      <div className="container">
        <h2>Skills</h2>
        <div className="skills-grid">
          {skillCategories.map((category, index) => (
            <div key={index} className="skill-category">
              <h3>{category.category}</h3>
              <div className="skill-tags">
                {category.skills.map((skill, idx) => (
                  <span key={idx} className="skill-tag">{skill}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
