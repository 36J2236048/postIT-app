import { userSchemaValidation } from "../Validations/UserValidations";
import {Container, Form, FormGroup, Input,Label, Button, Row, Col} from "reactstrap";
import {useForm} from "react-hook-form";
import {yupResolver} from "@hookform/resolvers/yup";
import { useSelector, useDispatch } from "react-redux";
import { useState } from "react";
import { registerUser } from "../Features/UserSlice"; //import addUser and deleteUser to execute the data and it will be added.
import { useNavigate} from "react-router-dom";
const Register = () => {
/*create a state for each component because it's for holding a value, 
when we enter a value in the inputs of the form that we create it 
useState will hold the values.
*/
const [name,setname ] = useState("");
const [email,setemail ] = useState("");
const [password,setpassword ] = useState("");
const [confirmPassword,setconfirmPassword ] = useState("");
const dispatch = useDispatch(); //used for calling function addUser(which means calling reducer for addUser).
const navigate = useNavigate();  //create instance for navigate to navigate to the login page.
const {register,
  handleSubmit,
  formState :{errors},
}= useForm({
  resolver:yupResolver(userSchemaValidation)
});
const onSubmit = (data)=>
{
  try
  {
    //userData is the payload 
    const UserData = {
      //data is the variable 
      name:data.name,
      email:data.email,
      password:data.password,
    }
    dispatch(registerUser(UserData)) // this the function to call addUser. // userData is a payload of addUser.
    console.log("Form Data", data);
    alert("Inserted the information Successfully!");
    navigate("/login"); //use the instance navigate to navigate to the login page.
  }
  catch(error)
  {
    console.log(error);// to catch the error.

  }
}
/*handleDelete is a function if we want to put the delete working, 
we should to create button for it, so the function handleDelete 
will be invoked and the deletion will happen.
*/
 
  
const userList = useSelector((state)=>state.users.value);
  return (
     <Container fluid>
      <Row className="formrow">
        <Col className="columndiv1">
        <Form className="div-form" onSubmit={handleSubmit(onSubmit)}> 
          <section className="form">
          
    <FormGroup className="form-control">  
      <input
        id="Name"
        name="Name"
        placeholder="Enter your name..."
        {...register("name",
        {onChange:(e)=>setname(e.target.value)})}
        type="text"
      /> 
      <p className="error">{errors.name?.message}</p>      
    </FormGroup> 

    <FormGroup className="form-control">
      <input
        id="Email"
        name="email"
        placeholder="Enter your email..."
        {...register("email",
          {onChange:(e)=>setemail(e.target.value)}
        )}
        type="email"
      /> 
      <p className="error">{errors.email?.message}</p>    
    </FormGroup>

    
    <FormGroup className="form-control">
      <input
        id="Password"
        name="password"
        placeholder="Enter your password..."
        {...register("password",
          {onChange:(e)=>setpassword(e.target.value)}
        )}
        type="password"
      />  
      <p className="error">{errors.password?.message}</p>      
    </FormGroup>

     
    <FormGroup className="form-control">
      <input
        id="CPassword"
        name="Cpassword"
        placeholder="Confirm your password..."
        {...register("confirmPassword",
          {onChange:(e)=>setconfirmPassword(e.target.value)}
        )} //action onChange to set the confirmPassword and address the value of confirmPassward.
        type="password"
      />  
      <p className="error">{errors.confirmPassword?.message}</p>              
    </FormGroup>

    <Button className="button" color="primary">
      Register
    </Button>
        </section> 
        </Form>
        </Col>
      </Row>    
    </Container>
    //userList is an array which store the data (exampledata).
  );
};

export default Register;
