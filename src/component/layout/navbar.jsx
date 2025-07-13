import { Badge, Button, Dropdown, FormControl, NavbarText } from 'react-bootstrap';
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import {FaShoppingCart} from 'react-icons/fa';
import {Link} from 'react-router-dom';
import { CartState } from '../../context/context';
import { AiFillDelete } from 'react-icons/ai';

function MenuBar() {
    const {
      state: {cart},
      dispatch
    } = CartState()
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
                    <Badge>{cart.length}</Badge>
                </Dropdown.Toggle>
                  <Dropdown.Menu>
                    {cart.length>0 ?
                    cart.map((prod)=>(
                      <Dropdown.Item key={prod.id} className='flex d-flex'>
                        <img
                          src={prod.image}
                          className='cartItemImg'
                          alt={prod.name}
                          height={50}
                          width={50}
                        />
                        <div>
                          <span>{prod.name}</span>
                          <span>{prod.price.split(".")[0]}</span>
                        </div>
                        <AiFillDelete
                        fontSize="20px"
                        style={{cursor: "pointer"}}
                        onClick={()=>{
                          dispatch({
                            type: "REMOVE_FROM_CART",
                            payload: prod
                          })
                        }}
                        />
                      </Dropdown.Item>
                    ))
                    :
                  <span style={{padding: 10}}>Cart is empty</span>
                
                  }
                  <Dropdown.Item>
                    <Link to="/cart"><Button>Go to Cart</Button></Link>
                  </Dropdown.Item>
                  </Dropdown.Menu>
            </Dropdown>
        </Nav>
      </Container>
    </Navbar>
  );
}

export default MenuBar;