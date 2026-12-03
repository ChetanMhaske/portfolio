import '../CSS/Profile.css'
import profile from '../../assets/Profile.jpg'

import {
  UserRound,
  Settings,
  ChartNoAxesColumnIncreasing,
  Code,
  Download,
  ChevronRight,
  LogOut,
} from "lucide-react";


const Profile = ({ref}) => {


    return (
        <section ref={ref} className="profileCard">
            <img src={profile} alt="" />
            <p className='p-tag'></p>

            <div>
                <h3><UserRound size={24} />View Profile <span className='go'><ChevronRight size={24} /></span></h3>
                <h3><Settings size={24} />Settings <span className='go'><ChevronRight size={24} /></span></h3>
            </div>
            <p className='p-tag'></p>
            
            <div>
                <h3><ChartNoAxesColumnIncreasing size={24} />My Projects <span className='go'><ChevronRight size={24} /></span></h3>
                <h3><Code size={24} />Resume <span className='go'><Download size={24} /></span></h3>
            </div>
            <p className='p-tag'></p>

            <div>
                <h3><LogOut size={24} />Logout</h3>
            </div>
        </section>
    )
}

export default Profile;