import { useEffect, useState } from 'react'
import '../CSS/Skills.css'
import axios from 'axios';


const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

const Skills = () => {

    const [skills,setSkills] = useState([]);

    const [loading,setLoading] = useState(true);
    const [error,setError] = useState(null);
    useEffect(()=>{
        async function fetchData() {
            setLoading(true);
            setError(null);
            try{
                const res = await axios.get(`${API_URL}/api/skills`);
                const data = res.data.data;
                setSkills(data);
            }catch(e){
                setError(e.message);
            }finally{
                setLoading(false);
            }
        }
        fetchData();
    },[]);


    if(loading) return <h1 style={{color:"#f2efe9"}}>Fetching Data from Server...</h1>;
    if(error) return <h1 style={{color:"#f2efe9"}}>{error + ": Problem in fetching from backend"}</h1>

    return (
        <section className="sk">
            {/* Section 1 */}
            <div className="theory">
                <p>What I work with</p>
                <h1>Skills</h1>
                <span className='desc'>The tools and technologies I used to build full-stack web and android<br className='nl'/> applications, grouped by what they're for.</span>
            </div>

            {/* Section 2 */}
            {
                skills.map((data)=>
                    <div key={data.id} className='skills-card'>
                        <p className='boxs'></p>
                        <h1>{data.title}</h1>
                        <p>{data.description}</p>
                        <div className='filter-bar'>
                            {
                                data.skills.map((tech)=>{
                                    return <p className='filter' key={Math.random()}>{tech}</p>
                                })
                            }
                        </div>
                    </div>
                
                )
            }

        </section>
    )
}

export default Skills



