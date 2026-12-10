/* eslint-disable react-hooks/set-state-in-effect */
import '../CSS/Projects.css'
import { useEffect, useState } from 'react';
import axios from 'axios';


const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';


const Projects = () => {

    const [projects,setProjects] = useState([]);

    const [loading,setLoading] = useState(true);
    const [error,setError] = useState(null);

    // filtering
    const [state,setState] = useState("");
    let [precisedData,setPrecisedData] = useState([]);



    // section 4
    useEffect(()=>{
        setLoading(true);
        setError(null);
        async function accessData() {
            try{
                const res = await axios.get(`${API_URL}/api/projects`);
                const data = res.data.data;
                setProjects(data);
            }catch(e){
                setError(e.message);
            }finally{
                setLoading(false);
            }
        }
        accessData();
    },[]);


    // filtering projects
    useEffect(()=>{
        setPrecisedData(projects)
        if(state == "All"){
            setPrecisedData(projects);
        }
        else if(state == "Full Stack"){
            setPrecisedData(projects.filter(data => {
                return data.category == "Full Stack";
            }))
        }
        else if(state == "Android"){
            setPrecisedData(projects.filter(data => {
                return data.category == "Android";
            }))
        }
        else if(state == "Frontend"){
            setPrecisedData(projects.filter(data => {
                return data.category == "Frontend";
            }))
        }
    },[projects, state])

    if(loading) return <h1 style={{color:"#f2efe9"}}>Fetching Data from Server...</h1>;
    if(error) return <h1 style={{color:"#f2efe9"}}>{error + ": Problem in fetching from backend"}</h1>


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
                <p className='filter' onClick={()=>setState("ALL")}>All</p>
                <p className='filter' onClick={()=>setState("Full Stack")}>Full Stack</p>
                <p className='filter' onClick={()=>setState("Android")}>Android</p>
                <p className='filter' onClick={()=>setState("Frontend")}>Frontend</p>
            </div>
            


            {/* Section 3 */}
            {/* Main Project */}
            {/* <div className="projects-sec">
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
            </div> */}



            {/* section 4 */}
            {/* Other Projects */}
            <div className='side-proj'>

                {
                    precisedData.map(data => (
                        <div className='proj-sec' key={data.id}>
                            <div >
                                {
                                    data.screenshot ? (
                                        <img className='projects-ss' src={data.screenshot} alt={data.title} style={{ cursor: 'pointer', objectFit: 'contain' }}
                                            onClick={(e) => {
                                                const img = e.currentTarget;
                                                if (img.requestFullscreen) {
                                                img.requestFullscreen().catch(() => {});
                                                } else if (img.webkitRequestFullscreen) {
                                                img.webkitRequestFullscreen();
                                                }
                                            }
                                        }/>
                                    ):(
                                        <span className='projects-ss'>[Project screenshot]</span>
                                    )
                                }
                            </div>
                            
                            <div className='project-details'>
                                <p className="project-head">{data.tag}</p>
                                
                                <h1>{data.title}</h1>

                                <div className="project-desc">
                                    {data.description}
                                </div>

                                <div className="filter-bar">
                                    {
                                        data.tech.map(title => (
                                            <span key={Math.random()} className='filter'>
                                                {title}
                                            </span>
                                        ))
                                    }
                                </div>

                                <div className="project-actions">
                                    <button type="button" className="btn-live-demo" onClick={()=>{
                                        if(data.liveUrl && data.liveUrl !== "#"){
                                            window.open(data.liveUrl,'_blank', 'noopener,noreferrer');
                                        }
                                    }}>
                                        Live Demo
                                    </button>
                                    <button type="button" className="btn-github" onClick={()=>{
                                        if(data.githubUrl && data.githubUrl !== "#"){
                                            window.open(data.githubUrl,'_blank', 'noopener,noreferrer');
                                        }
                                    }}>
                                        GitHub
                                    </button>
                                </div>
                            </div>
                        </div> 
                    ))
                }
            </div>


            {/* section 5 */}
            {/* More on GitHub */}
            <div className="extra">
                <h2>Want to see more?</h2>
                <p>More code and experiments are on my GitHub.</p>
                <button
                    type="button"
                    className="github"
                    onClick={() => {
                        window.open('https://github.com/ChetanMhaske', '_blank', 'noopener,noreferrer');
                    }}
                >
                    Visit GitHub →
                </button>
            </div>
        </section>
    )
}

export default Projects 