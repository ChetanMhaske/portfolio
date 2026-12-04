import '../CSS/Profile.css'
import profile from '../../assets/Profile.jpg'

import {
  UserRound,
  Settings,
  ChartNoAxesColumnIncreasing,
  Code,
  Download,
  ChevronRight,
  MessageSquarePlus,
  AlertTriangle   
//   LogOut,
} from "lucide-react";
import { useState } from 'react';


const Profile = ({ref}) => {


    const [isHovered,setisHovered] = useState(false);

    function handleConnect(){
        window.open('https://www.linkedin.com/in/chetan5/','_blank','noopener,noreferrer');
    }


    


    return (
        <section ref={ref} className="profileCard">
            <img src={profile} alt="" />
            
            <p className='p-tag'></p>
            <div>
                <h3><UserRound size={24} />View Profile<AlertTriangle onMouseEnter={()=>setisHovered(true)} onMouseLeave={() => setisHovered(false)} color="#ef4444" size={24}/><span className='go'><ChevronRight size={24} /></span></h3>
                <h3><Settings size={24} />Settings<AlertTriangle onMouseEnter={()=>setisHovered(true)} onMouseLeave={() => setisHovered(false)} color="#ef4444" size={24}/> <span className='go'><ChevronRight size={24} /></span></h3>
            </div>

            <p className='p-tag'></p>
            <div>
                <h3><ChartNoAxesColumnIncreasing size={24} />My Projects<AlertTriangle onMouseEnter={()=>setisHovered(true)} onMouseLeave={() => setisHovered(false)} color="#ef4444" size={24}/> <span className='go'><ChevronRight size={24} /></span></h3>
                <h3><Code size={24} />Resume<AlertTriangle onMouseEnter={()=>setisHovered(true)} onMouseLeave={() => setisHovered(false)} color="#ef4444" size={24}/> <span className='go'><Download size={24} /></span></h3>
            </div>

            <p className='p-tag'></p>
            <div>
                <h3 onClick={handleConnect} className='linkedin'><MessageSquarePlus size={24} />LinkedIn<span className='go'><ChevronRight size={24} /></span></h3>
            </div>


            {
                isHovered && (
                    <div style={{
                        position: 'absolute',
                        top: '100%',
                        left: '0',
                        marginTop: '8px',
                        padding: '8px 12px',
                        backgroundColor: '#333',
                        color: '#ff0000',
                        borderRadius: '4px',
                        whiteSpace: 'nowrap',
                        zIndex: 10,
                    }}>
                        Not Working Right Now!!!
                    </div>
                )
            }
        </section>
    )
}

export default Profile;