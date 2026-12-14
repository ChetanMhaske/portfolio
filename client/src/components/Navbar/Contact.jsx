import { useEffect, useState } from 'react'
import '../CSS/Contact.css'
import axios from 'axios';


const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';




const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        msg: '',
    });

    const [contact,setContact] = useState([]);
    const [loading,setLoading] = useState(true);
    const [error,setError] = useState(null);
    
    
    useEffect(()=>{
        setLoading(true);
        setError(null);

        async function fetchContact() {
            try{
                const res = await axios.get(`${API_URL}/api/contact`)
                setContact(res.data.data)
            }catch(e){
                setError(e.message)
            }finally{
                setLoading(false);
            }
        }


        fetchContact()
    },[])




    const handleChange = (e) => {
        setFormData({...formData,[e.target.name]:e.target.value})
    }


    const handleSubmit = async (e) => {
        e.preventDefault(); // stops page reload on each click

        try{
            const res = await axios.post(`${API_URL}/api/email`,formData)
            if(res.data.success){
                alert(res.data.message);
            }
            setFormData({ 
                name: '',
                email: '',
                subject: '',
                msg: '',
             });
        }catch(e){
            setError(e.message);
        }

    }

    if(loading) return <h1 style={{color:"#f2efe9"}}>Fetching Data from Server...</h1>;
    if(error) return <h1 style={{color:"#f2efe9"}}>{error}</h1>
    return (
        <main className='contact-details'>
            {/* Section 1 */}
            <section className="theory">
                <p>Get in touch</p>
                <h1>Contact</h1>
                <span className='desc'>I'm open to full-stack MERN, frontend and backend opportunities. Send me a <br className='nl'/> message and I'll get back to you.</span>
            </section>

            
            {/* Section 2 */}
            <section className='details'>
                <div className='info'>
                    <div className='links'>
                        {
                            contact.map(data=>{
                                return <div className='card' key={data.id}>
                                    <div className='box'></div>
                                    <div className='data'>
                                        <p style={{fontSize:"13px"}}>{data.label}</p>
                                        <a href={data.href} target='_blank' style={{textDecoration:"none", fontSize:"18px",color:"#f2efe9"}}>{data.value}</a>
                                    </div>
                                </div>
                            })
                        }
                        <div className='filter'>
                            <span className="status-dot" aria-hidden="true"></span>
                            <p style={{margin:"0",fontSize:"15px"}}>Open to work. React.js, Express.js, Node.js, SQL/NoSQL...</p>
                        </div>
                    </div>
                </div>
                <div className='message'>
                        <form onSubmit={handleSubmit}>
                            <h1>Send a message</h1>

                            <div className="field">
                                <label htmlFor="name">Name</label>
                                <input id="name" name='name' value={formData.name} onChange={handleChange} type="text" placeholder="Your name" />
                            </div>

                            <div className="field">
                                <label htmlFor="email">Email</label>
                                <input id="email" name='email' value={formData.email} onChange={handleChange} type="email" placeholder="you@example.com" />
                            </div>

                            <div className="field">
                                <label htmlFor="subject">Subject</label>
                                <input id="subject" name='subject' value={formData.subject} onChange={handleChange} type="text" placeholder="What is this about" />
                            </div>

                            <div className="field field-full">
                                <label htmlFor="msg">Message</label>
                                <textarea id="msg" name='msg' value={formData.msg} onChange={handleChange} placeholder="Write your message here" />
                            </div>

                            <button type="submit">Send Message →</button>
                        </form>
                </div>
            </section>
        </main>
    )
}

export default Contact