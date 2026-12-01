import { Container, Navbar, NavbarBrand } from 'reactstrap';
import logo from '../img/adventofcode.svg';

function NavbarComponent() {
    return (
        <Navbar color="dark" light>
          <Container>
            <NavbarBrand href="/">
              <img src={logo} alt="Advent of Code" height="30" />
            </NavbarBrand>
          </Container>
        </Navbar>
    )
}

export default NavbarComponent;