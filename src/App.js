import logo from './assets/img/adventofcode.svg';
import React from 'react';
import { Container, Navbar, NavbarBrand } from 'reactstrap';
import './App.css';
import HomePage from './assets/pages/HomePage';
import Day1 from './assets/pages/Day1';
import {BrowserRouter, Routes, Link, Route} from 'react-router-dom';

function App() {
  return (
    <BrowserRouter>
      <nav>
        <Link to="/">Home</Link> | {" "}
        <Link to="/day1">Day 1</Link> |{" "}
      </nav>

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/day1" element={<Day1 />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
