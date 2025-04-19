import { Badge, Dropdown, FormControl, NavbarText } from 'react-bootstrap';
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import {FaShoppingCart} from 'react-icons/fa';
import {Link} from 'react-router-dom';

function MenuBar() {
  return (
    <Navbar expand="lg" className="bg-body-tertiary">
      <Container>
        <NavbarText><Link to="/">Shopping cart</Link></NavbarText>
        <NavbarText className="search">
            <FormControl style={{width:500}} placeholder='search a product' className='m-auto'/>
        </NavbarText>
        <Nav>
            <Dropdown>
                <Dropdown.Toggle variant="success" id="dropdown-basic">
                    <FaShoppingCart color="white" fontSize="25px"/>
                    <Badge>10</Badge>
                </Dropdown.Toggle>

                {/* <Dropdown.Menu>
                    <Dropdown.Item href="#/action-1">Action</Dropdown.Item>
                    <Dropdown.Item href="#/action-2">Another action</Dropdown.Item>
                    <Dropdown.Item href="#/action-3">Something else</Dropdown.Item>
                </Dropdown.Menu> */}
            </Dropdown>
        </Nav>
      </Container>
    </Navbar>
  );
}

export default MenuBar;