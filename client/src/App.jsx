import {lazy,Suspense} from 'react';
import {BrowserRouter,Routes,Route} from 'react-router'
import './App.css';
const Navbar = lazy (() => import('./components/Navbar'));
const About = lazy (() => import('./components/Navbar/About'));
const Projects = lazy  (() => import('./components/Navbar/Projects'));
const Profile = lazy  (() => import('./components/Navbar/Profile'));
const Contact = lazy  (() => import('./components/Navbar/Contact'));
const Skills = lazy  (() => import('./components/Navbar/Skills'));

const App = () => {
  return (

    <BrowserRouter>
      <Suspense fallback={<div></div>}>
        <Navbar />
      </Suspense>
      <Routes>
        
        
        <Route path='/' element={
          <Suspense fallback={<h1>Loading...</h1>}>
            <About/>
          </Suspense>
        }/>
        
        
        <Route path='/about' element={
          <Suspense fallback={<h1>Loading...</h1>}>
            <About/>
          </Suspense>
        }/>
        
        
        <Route path='/projects' element={
          <Suspense fallback={<h1>Loading...</h1>}>
            <Projects/>
          </Suspense>
        }/>
        
        
        <Route path='/skills' element={
          <Suspense fallback={<h1>Loading...</h1>}>
            <Skills/>
          </Suspense>
        }/>
        
        
        <Route path='/contact' element={
          <Suspense fallback={<h1>Loading...</h1>}>
            <Contact/>
          </Suspense>
        }/>
        
        
        <Route path='/profile' element={
          <Suspense fallback={<h1>Loading...</h1>}>
            <Profile/>
          </Suspense>
        }/>


      </Routes>
    </BrowserRouter>

  )
}

export default App