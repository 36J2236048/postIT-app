import "./App.css";
import Header from "./Components/Header";
import Home from "./Components/Home";
import Footer from "./Components/Footer";
import Login from "./Components/Login";
import Register from "./Components/Register";
import Profile from "./Components/Profile";
import UpdateUser from "./Components/UpdateUser";
import "bootstrap/dist/css/bootstrap.min.css";
import {Container,Row,Col} from "reactstrap";
import {BrowserRouter as Router,Routes,Route} from "react-router-dom";
import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";
const App = () => {
  const email = useSelector((state)=> state.users.users.email);
  return (
    <>
    <Container>
      <Router>
        <Row>
          {email ? ( //if email is ther header will be there
            <>
            <Header/>
            </> //if email not there null no header
            ) : null} 
        
      </Row>

      <Row className="main">
         <Routes>
          <Route path="/" element={email? <Home/> : <Navigate to="/login"/>}></Route>
          <Route path="/login" element={<Login/>}></Route>
          <Route path="/profile" element={<Profile/>}></Route>
          <Route path="/register" element={<Register/>}></Route>
          <Route path="/update/:user_email/:user_name/:user_password" 
          element={<UpdateUser/>} ></Route>
         </Routes>
      </Row>

      <Row>
        {email ? ( //if email is there display footer
          <>
          <Footer/>
          </> //if no email don't display footer
          ) : null}
        
      </Row>

      </Router>
      
    </Container>  
   
    </>
  );
};
//no need to import </Example> in App.js
export default App;
