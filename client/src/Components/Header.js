import {Container, Nav, NavItem, NavLink, Navbar} from "reactstrap";
import { Link } from "react-router-dom";
import logo from "../Images/logo-t.png";
import { logout } from "../Features/UserSlice";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
const Header = () => {
const dispatch = useDispatch();
const navigate = useNavigate();
const handlelogout = async () => {
  dispatch(logout());
  await new Promise((resolve) => setTimeout(resolve, 100));
  navigate("/");
}
  return (
    <Container>
      <Navbar className="header">
        <Nav>

           <NavItem>
            <Link to="/">
              <img src={logo}></img>
            </Link>
          </NavItem>
          
          <NavItem>
            <Link  className="my-link" to="/">
              Home
            </Link>
          </NavItem>

          <NavItem>
            <Link className="my-link" to="/profile">
              Profile
            </Link>
          </NavItem>

          <NavItem>
            <Link className="my-link" to="#" onClick={handlelogout}>
              Logout
            </Link>
          </NavItem>
        </Nav>
      </Navbar>
    </Container>


  );
};

export default Header;
