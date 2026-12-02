import { useState } from 'react'
import About from './Navbar/About'
import Contact from './Navbar/Contact'
import Projects from './Navbar/Projects'
import Profile from './Navbar/Profile'
import Skills from './Navbar/Skills'

import './Navbar/Navbar.css'
import hamburgerIcon from '../assets/hamburgerrr.jpg'

const Navbar = () => {

    const [isOpen, setIsOpen] = useState(false);

    function toggleMenu(){
        setIsOpen(!isOpen);
    }


    return (
        <header className={`main ${isOpen ? 'open' : ''}`}>
            
            <button className="menu-btn" onClick={toggleMenu}>
                <img src={hamburgerIcon} className='image' alt="" />
            </button>

            <section></section>
            <About />
            <Projects />
            <Skills />
            <Contact />
            <Profile />
        </header>
    )
}

export default Navbar