import React from 'react';
import {BrowserRouter,Routes,Route} from 'react-router'
import './App.css';
import Navbar from './components/Navbar';

const App = () => {
  return (

    <BrowserRouter>
      <Navbar />
      <p></p>
    </BrowserRouter>

  )
}

export default App