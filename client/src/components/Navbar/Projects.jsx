import '../CSS/Projects.css'
import { useState } from 'react';





const PROJECTS_DATA = [
  {
    id: 1,
    featured: true,
    category: 'Full Stack',
    title: 'QuizNova',
    description:
      'A full-stack MERN quiz application with a responsive React interface, an Express and Node.js API, and MongoDB for data.',
    tech: ['React', 'Node.js', 'Express', 'MongoDB'],
    liveUrl: '#',
    githubUrl: '#',
    screenshot: '', // Add imported image path when ready
  },
];








const Projects = () => {

    return (
        <section className="projs">
            
            
            {/* Section 1 */}
            <div className="theory">
                <p>Things I've built</p>
                <h1>Projects</h1>
                <span className='desc'>A selection of full-stack web and Android work, from personal builds to<br className='nl'/> internships and freelance projects</span>
            </div>
            


            {/* Section 2 */}
            <div className='filter-bar'>
                <p className='filter'>All</p>
                <p className='filter'>Full Stack</p>
                <p className='filter'>Android</p>
                <p className='filter'>Frontend</p>
            </div>
            


            {/* Section 3 */}
            <div className="projects-sec">
                <div className="projects-ss">
                    <span>[Project screenshot]</span>
                </div>

                <div className="project-details">
                    <p className="project-head">FEATURED · FULL STACK</p>
                    <h1>QuizNova</h1>
                    <div className="project-desc">
                        A full-stack MERN quiz application with a responsive React interface,
                        an Express and Node.js API, and MongoDB for data. [Add what users
                        can do and one highlight.]
                    </div>

                    <div className="filter-bar">
                        <span className="filter">React</span>
                        <span className="filter">Node.js</span>
                        <span className="filter">Express</span>
                        <span className="filter">MongoDB</span>
                    </div>

                    <div className="project-actions">
                        <button type="button" className="btn-live-demo">
                            Live Demo
                        </button>
                        <button type="button" className="btn-github">
                            GitHub
                        </button>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Projects 