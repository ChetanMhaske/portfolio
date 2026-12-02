import { useState } from 'react'
import { NavLink } from 'react-router'
// import About from './Navbar/About'
// import Contact from './Navbar/Contact'
// import Projects from './Navbar/Projects'
// import Profile from './Navbar/Profile'
// import Skills from './Navbar/Skills'

import './Navbar/Navbar.css'
import hamburgerIcon from '../assets/hamburgerrr.jpg'

const Navbar = () => {

    const [isOpen, setIsOpen] = useState(false);

    function toggleMenu(){
        setIsOpen(!isOpen);
    }

    const closeMenu = () => setIsOpen(false);


    return (
        <header className={`main ${isOpen ? 'open' : ''}`}>
            
            <button className="menu-btn" onClick={toggleMenu}>
                <img src={hamburgerIcon} className='image' alt="" />
            </button>


            <NavLink to='/about' onClick={closeMenu} className='about'>
                <p>ABOUT</p>
            </NavLink>
            <NavLink to='/projects' onClick={closeMenu} className='projects'>
                <p>PROJECTS</p>
            </NavLink>
            <NavLink to='/skills' onClick={closeMenu} className='skills'>
                <p>SKILLS</p>
            </NavLink>
            <NavLink to='/contact' onClick={closeMenu} className='contact'>
                <p>CONTACT</p>
            </NavLink>
            <NavLink to='/profile' onClick={closeMenu} className='profile'>
                <p>PROFILE</p>
            </NavLink>

            
            {/* <About />
            <Projects />
            <Skills />
            <Contact />
            <Profile /> */}
        </header>
    )
}

export default Navbar