import { Download,Link,MessageSquarePlus } from 'lucide-react';
// import { FaGithub } from 'react-icons/fa';
import profile from '../../assets/Chetan.png'
import reactLogo from '../../assets/react.png'

import '../CSS/About.css'
// import { useEffect } from 'react';
const About = () => {

    function handleResume(){
        alert("Not Working Right Now...")
    }

    function handleConnect(){
        window.open('https://www.linkedin.com/in/chetan5/','_blank','noopener,noreferrer');
    }


    return (
        <section className='abtCard'>

            {/* Sub Section 1 */}
            <div className='main-div'>
                
                {/* Main Div part 1 */}
                <img src={profile} alt="Profile" />
                
                {/* Main Div part 2 */}
                <div className='details'>
                    <p>Hello, I'm</p>
                    <div className='name'><span>Chetan Mhaske</span></div>
                    <p>Full Stack Devleoper</p>
                    <div className='lookUp'>Fresher Candidate, Looking for a full time opportunity in the fields like full stack development, Frontend Developer, Backend Developer</div>
                    <div className='extras'>
                        <button className='resume' onClick={handleResume}>Download Resume <Download size={20}/></button>
                        <button className='connect' onClick={handleConnect}>Contact Me <MessageSquarePlus  size={20}/></button>
                    </div>
                </div>
            </div>


            {/* Sub Section 2 */}
            <div className='work-exp'>
                {/* Work exp part 1 */}
                <div className='proj-built'>
                    <div>
                        <h1>3+</h1>
                    </div>
                    <p>Projects Built</p>
                </div>
                <div className='proj-built'>
                    <div>
                        <h1>8+</h1>
                    </div>
                    
                    <p>Technologies</p>
                </div>
                <div className='proj-built'>
                    <div className='intern'>
                        <p className='nm'>Leaplooms Technologies</p>
                        <h4 className='dt'>Part Time Full Stack Developer</h4>
                        <h4 className='dt'>Sep/15-Dec/15 (2026)</h4>
                    </div>
                    
                    <p style={{paddingTop:"1rem"}}>Internship</p>
                </div>
                <div className='proj-built'>
                    <div>
                        <div className='intern'>
                        <p className='nm'>URSPLIT <Link className='ursplit' onClick={()=>{
                            window.open('https://play.google.com/store/apps/dev?id=5994933784994920733','_blank','noopener,noreferrer')
                        }} size={20}/></p>
                        <h4 className='dt'>Android App Developer</h4>
                        <h4 className='dt'>since 2024</h4>
                    </div>
                    </div>
                    
                    <p style={{paddingTop:"1rem"}}>Freelance</p>
                </div>
            </div>

            {/* Sub Section 3 */}
            <div className='story-section'>
                <div className='story-header'>
                    <span className='story-num'>01</span>
                    <h2>My Details</h2>
                    <div className='story-line'></div>
                </div>

                <div className='story-content'>
                    <div className='story-text'>
                        <p>
                            I started my coding journey with Java and Android development, which sparked
                            my passion for building practical software and working with APIs from the ground up.
                        </p>
                        <p>
                            I eventually transitioned into full-stack web development, building responsive
                            React, Node.js, Express, and MongoDB applications—such as Nexpay | Fintech Dashboard
                            gaining hands-on experience through internships and projects.
                        </p>
                    </div>

                    <div className='story-meta'>
                        <p><span>Location:</span> Pune, India</p>
                        <p><span>Email:</span> chetanmhaske451@gmail.com</p>
                        <p><span>Status:</span> Open to work</p>
                        <p><span>Languages:</span> English, Marathi, Hindi</p>
                    </div>
                </div>
            </div>


            {/* Sub Section 4 */}
            <div className='story-section'>
                <div className='story-header'>
                    <span className='story-num'>02</span>
                    <h2>What I Do</h2>
                    <div className='story-line'></div>
                </div>

                <div className='what-i-do-grid'>
                    <div className='do-card'>
                        <div className='do-icon'></div>
                        <p className='h'>Frontend</p>
                        <p>React, responsive layouts and clean, accessible interfaces.</p>
                    </div>

                    <div className='do-card'>
                        <div className='do-icon'></div>
                        <p className='h'>Backend</p>
                        <p>Node, Express and REST APIs with authentication.</p>
                    </div>

                    <div className='do-card'>
                        <div className='do-icon'></div>
                        <p className='h'>Database</p>
                        <p>MongoDB schemas, queries and data modelling.</p>
                    </div>
                </div>
            </div>

            {/* Sub Section 5 */}
            <div className='story-section'>
                <div className='story-header'>
                    <span className='story-num'>03</span>
                    <h2>Education & Experience</h2>
                    <div className='story-line'></div>
                </div>

                <div className='edu-exp-list'>
                    <div className='edu-exp-item'>
                        <span className='edu-exp-date'>2023 – 2026</span>
                        <div className='edu-exp-details'>
                            <p className='det-p'>B.E. — Graduated June 2026</p>
                            <p>Computer Engineering · Full-stack MERN & Android development</p>
                        </div>
                    </div>

                    <div className='edu-exp-item'>
                        <span className='edu-exp-date'>Sep – Dec 2026</span>
                        <div className='edu-exp-details'>
                            <p className='det-p'>Full Stack Development Intern, Leaplooms Technologies</p>
                            <p>Worked on ticket management software, REST APIs, and automated testing with Playwright with AI Assistance</p>
                        </div>
                    </div>

                    <div className='edu-exp-item'>
                        <span className='edu-exp-date'>since-2024</span>
                        <div className='edu-exp-details'>
                            <p className='det-p'>Freelance Android Developer, URSPLIT</p>
                            <p>Developed Android apps integrating firebase console for Google based Authentication</p>
                        </div>
                    </div>

                    <div className='edu-exp-item'>
                        <span className='edu-exp-date'>2026</span>
                        <div className='edu-exp-details'>
                            <p className='det-p'>MERN Full-Stack Track, AccioJob</p>
                            <p>Hands-on full-stack web development training with React, Node.js, Express, and MongoDB</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Sub Section 6 */}
            <div className='story-section'>
                <div className='story-header'>
                    <span className='story-num'>04</span>
                    <h2>Tech Snapshot</h2>
                    <div className='story-line'></div>
                </div>

                <div className='tech-snapshot-list'>
                    <span className='tech-pill'>JavaScript</span>
                    <span className='tech-pill'>React</span>
                    <span className='tech-pill'>Node.js</span>
                    <span className='tech-pill'>Express</span>
                    <span className='tech-pill'>MongoDB</span>
                    <span className='tech-pill'>Java</span>
                    <span className='tech-pill'>Git</span>
                    <span className='tech-pill'>Postman</span>
                </div>
            </div>

            {/* Sub Section 7 */}
            <div className='story-section'>
                <div className='story-header'>
                    <span className='story-num'>05</span>
                    <h2>Beyond Code</h2>
                    <div className='story-line'></div>
                </div>

                <div className='what-i-do-grid'>
                    <div className='do-card'>
                        <div className='do-icon'></div>
                        <p className='h'>Android & Play Console</p>
                        <p>Building and publishing Android apps with Java, Firebase, and API integrations.</p>
                    </div>

                    <div className='do-card'>
                        <div className='do-icon'></div>
                        <p className='h'>Problem Solving & DSA</p>
                        <p>Practicing Data Structures and Algorithms in Java and JavaScript across coding platforms.</p>
                    </div>

                    <div className='do-card'>
                        <div className='do-icon'></div>
                        <p className='h'>Next Goal</p>
                        <p>Deepening flow of middleware-routes-controller, And improve backend is the main goal...</p>
                    </div>
                </div>
            </div>

            {/* Sub Section 8 */}
            <div className='cta-banner'>
                <h2>Let’s build something together</h2>
                <p>Open to full-time MERN stack, frontend, and backend opportunities.</p>
                <button type='button' className='cta-btn' onClick={handleConnect}>
                    Get in touch →
                </button>
            </div>
        </section>
    )
}


export default About;