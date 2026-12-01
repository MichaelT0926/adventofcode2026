import React from 'react';
import {Container, Navbar, NavbarBrand} from 'reactstrap';
import logo from '../img/adventofcode.svg';
import NavbarComponent from '../components/Navbar';
import { Button } from 'reactstrap';

function HomePage() {
    return (
        <div className="App">
            <NavbarComponent />
            <Container>
              <h1>Welcome to Advent of Code</h1>
              <p>Happy coding!</p>
          </Container>
        </div>
    )
}

export default HomePage;