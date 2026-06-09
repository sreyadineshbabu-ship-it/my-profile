import React from 'react';
import { ExternalLink, Github } from 'lucide-react';

function Projects() {
  const projects = [
    {
      title: 'Portfolio Website',
      description: 'A modern, responsive portfolio website built with React showcasing my work and skills.',
      tags: ['React', 'CSS3', 'JavaScript', 'Responsive Design'],
      github: 'https://github.com/sreyadineshbabu-ship-it',
      demo: '#'
    },
    {
      title: 'Project 2',
      description: 'Add your project details here. Update these examples with your actual projects.',
      tags: ['Technology 1', 'Technology 2', 'Technology 3'],
      github: '#',
      demo: '#'
    },
    {
      title: 'Project 3',
      description: 'Another exciting project you\'ve worked on. Replace these with your real projects.',
      tags: ['Skill 1', 'Skill 2', 'Skill 3'],
      github: '#',
      demo: '#'
    }
  ];

  return (
    <section id="projects" className="projects">
      <div className="container">
        <h2>Projects & Portfolio</h2>
        <div className="projects-grid">
          {projects.map((project, index) => (
            <div key={index} className="project-card">
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className="project-tags">
                {project.tags.map((tag, idx) => (
                  <span key={idx} className="tag">{tag}</span>
                ))}
              </div>
              <div className="project-links">
                {project.github !== '#' && (
                  <a href={project.github} target="_blank" rel="noopener noreferrer" className="link">
                    <Github size={20} /> GitHub
                  </a>
                )}
                {project.demo !== '#' && (
                  <a href={project.demo} target="_blank" rel="noopener noreferrer" className="link">
                    <ExternalLink size={20} /> Demo
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
        <p className="note">Update the projects array in Projects.js with your actual projects!</p>
      </div>
    </section>
  );
}

export default Projects;
