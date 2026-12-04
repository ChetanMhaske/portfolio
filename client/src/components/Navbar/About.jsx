import { Download,Link,MessageSquarePlus } from 'lucide-react';
// import { FaGithub } from 'react-icons/fa';
import profile from '../../assets/Profile.jpg'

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
                    <p>MERN Stack Devleoper</p>
                    <div className='lookUp'>Fresher Candidate, Looking for full time opportunity in the fields like full stack development, Frontend Developer, Backend Developer</div>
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
                        <h3 className='nm'>Leaplooms Technologies</h3>
                        <h4 className='dt'>Part Time Full Stack Developer</h4>
                        <h4 className='dt'>Sep/15-Dec/15 (2026)</h4>
                    </div>
                    
                    <p style={{paddingTop:"1rem"}}>Internship</p>
                </div>
                <div className='proj-built'>
                    <div>
                        <div className='intern'>
                        <h3 className='nm'>URSPLIT <Link className='ursplit' onClick={()=>{
                            window.open('https://play.google.com/store/apps/dev?id=5994933784994920733','_blank','noopener,noreferrer')
                        }} size={20}/></h3>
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
                            React, Node.js, Express, and MongoDB applications—such as QuizNova—while
                            gaining hands-on experience through internships and projects.
                        </p>
                    </div>

                    <div className='story-meta'>
                        <p><span>Location:</span> Pune, India</p>
                        <p><span>Email:</span> chetan.mhaske@example.com</p>
                        <p><span>Status:</span> Open to work</p>
                        <p><span>Languages:</span> English, Marathi, Hindi</p>
                    </div>
                </div>
            </div>
        </section>
    )
}


export default About;