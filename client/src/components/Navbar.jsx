import { Suspense, useState, useRef, lazy, useEffect } from 'react'
import { NavLink } from 'react-router'
import { ChevronDown,Loader2  } from 'lucide-react'

// import About from './Navbar/About'
// import Contact from './Navbar/Contact'
// import Projects from './Navbar/Projects'
// import Profile from './Navbar/Profile'
// import Skills from './Navbar/Skills'



import './CSS/Navbar.css'
import hamburgerIcon from '../assets/hamburger.png'
const Profile = lazy(()=>import("./Navbar/Profile")) ;

const Navbar = () => {

    const [isOpen, setIsOpen] = useState(false);
    const [showProfile,setShowProfile] = useState(false);


    const navRef = useRef(null);
    const profileBtnRef = useRef(null);
    const profileCardRef = useRef(null);


    useEffect(()=>{
        const handleClickOutside = (event) => {
            const clickedBtn = profileBtnRef.current?.contains(event.target);
            const clickedCard = profileCardRef.current?.contains(event.target);
            if(!clickedBtn && !clickedCard){
                setShowProfile(false);
            }

            if(navRef.current && !navRef.current.contains(event.target)){
                setIsOpen(false);
            }
        }

        document.addEventListener('mousedown',handleClickOutside);
        return () => {
            document.removeEventListener('mousedown',handleClickOutside);
        }
    },[])

    function toggleMenu(){
        setIsOpen(!isOpen);
    }

    function toggleProfile(){
        setShowProfile(!showProfile)
    }

    const closeAll = () => (setIsOpen(false),setShowProfile(false));


    return (
        <nav ref={navRef} className={`main ${isOpen ? 'open' : ''}`}>
            
            <button className="menu-btn" onClick={toggleMenu}>
                <img src={hamburgerIcon} className='image' alt="" />
            </button>


            <NavLink to='/about' onClick={closeAll} className='about'>
                <p>About</p>
            </NavLink>
            <NavLink to='/projects' onClick={closeAll} className='projects'>
                <p>Projects</p>
            </NavLink>
            <NavLink to='/skills' onClick={closeAll} className='skills'>
                <p>Skills</p>
            </NavLink>
            <NavLink to='/contact' onClick={closeAll} className='contact'>
                <p>Contact</p>
            </NavLink>
            
            
            <button ref={profileBtnRef} type="button" onClick={toggleProfile} className='profile profile-btn'>
                <p>Profile <ChevronDown size={24} /></p>
            </button>
            {showProfile && (
                <Suspense fallback={<div style={{
                    marginRight:"1rem"
                }}><Loader2 color='#e8890c' size={24}/></div>}>
                    <Profile ref={profileCardRef}/>
                </Suspense>
            )}

        </nav>
    )
}

export default Navbar