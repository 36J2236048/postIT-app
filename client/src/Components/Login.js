import { Container, Form, FormGroup, Input, Label, Button } from "reactstrap";
import logo from "../Images/logo-t.png";
import { Link } from "react-router-dom";
import {useState} from "react";
import { useDispatch } from "react-redux";
import { login } from "../Features/UserSlice";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";
const Login = () => {
const [email,setemail ] = useState("");
const [password,setpassword ] = useState("");
const dispatch = useDispatch();
const user = useSelector((state) => state.users.user); //these user and isSucess and isError are stored in the store.
const isSuccess = useSelector((state) => state.users.isSuccess);//to access them it will be by using useSelector function.
const isError = useSelector((state) => state.users.isError);
const navigate = useNavigate();
const handleLogin=()=>
{
  try
  {
    const UserData = {
      email:email,
      password:password,
    }
    dispatch(login(UserData));
  }
    catch(error)
    {
      console.log(error);
  
    }
}
//useEffect is used to automatically execute whenever the webpage is re-rendering and refreshing.
useEffect(() => {
  if (isError) {
    navigate("/login");
  }
  if (isSuccess) {
    navigate("/");
  } else {
    navigate("/login");
  }
}, [user, isError, isSuccess]);

  return (
    <Container>
      <img src={logo}></img>
      <Form>
        <Label for="exampleEmail">
        Email
      </Label>
    <FormGroup floating>
      <Input
        id="Email"
        name="email"
        placeholder="Email"
        type="email"
        onChange={((e)=>setemail(e.target.value))}
      />  
      <Label for="exampleEmail">
        Enter email
      </Label>    
    </FormGroup>

    <Label for="examplePassword">
        Password
      </Label>
    <FormGroup floating>
      <Input
        id="Password"
        name="password"
        placeholder="Password"
        type="password"
         onChange={((e)=>setpassword(e.target.value))}
      />
       <Label for="examplePassword">
        Enter password
      </Label>      
    </FormGroup>
    <Button color="primary" onClick={()=>handleLogin()}>
      Login
    </Button>
    <p className="smalltext">
    No account? <Link to="/register">Sign up Here</Link></p>
  </Form>
    </Container>
  );
};

export default Login;
