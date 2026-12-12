import { useEffect, useState } from 'react'
import '../CSS/Skills.css'
import axios from 'axios';


const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

const Skills = () => {

    const [skills,setSkills] = useState([]);
    const [learning,setLearning] = useState([]);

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
                
                
                const res1 = await axios.get(`${API_URL}/api/learning`);
                const data1 = res1.data.data;
                setLearning(data1);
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
        <main className="sk">
            {/* Section 1 */}
            <section className="theory">
                <p>What I work with</p>
                <h1>Skills</h1>
                <span className='nl'>The tools and technologies I used to build full-stack web and android<br className='nl'/> applications, grouped by what they're for.</span>
            </section>

            {/* Section 2 */}
            <section className='skills-grid'>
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


            {/* section 3 */}
            <section className='LEARNING'>
                <div className='hardcoded'>
                    <p>CURRENTLY LEARNING</p>
                    <h1>Next on my List</h1>
                </div>

                <div className='fetched-data'>
                    <div className='filter-bar'>
                        {
                            learning.map((data)=>{
                                return <p className='filter' key={data}>{data}</p>
                            })
                        }
                    </div>
                </div>
            </section>

        </main>
    )
}

export default Skills



