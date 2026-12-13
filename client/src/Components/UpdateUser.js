import { userSchemaValidation } from "../Validations/UserValidations";
import {Container, Form, FormGroup, Input,Label, Button, Row, Col} from "reactstrap";
import {useForm} from "react-hook-form";
import {yupResolver} from "@hookform/resolvers/yup";
import { useSelector, useDispatch } from "react-redux";
import { useState } from "react";
import { updateUser } from "../Features/UserSlice"; 
import { useParams } from "react-router-dom"; //use this to access the parameters.
const UpdateUser = () =>{
    const {user_email,user_name,user_password} =useParams(); //comes from register page.
    const [name,setname ] = useState(user_name);
    const [email,setemail ] = useState(user_email);
    const [password,setpassword ] = useState(user_password);
    const [confirmPassword,setconfirmPassword ] = useState(user_password);
    const {register,
           handleSubmit,
           formState :{errors},
}= useForm({
  resolver:yupResolver(userSchemaValidation)
});
const dispatch= useDispatch();
const handleUpdate=(data)=>
{
     const UserData = {
          //data is the variable 
          name:data.name,
          email:data.email,
          password:data.password,
        }
       // dispatch(updateUser(UserData)) // this the function to call updateUser. // userData is a payload of addUser.
        alert("Updated Successfully!") //adding alert message to confirm that update is successful for a selected record.
}
    return(
        <Container fluid>
        <Row className="formrow">
          <Col className="columndiv1">
          <Form className="div-form" onSubmit={handleSubmit(handleUpdate)}> 
            <section className="form">
          <h1>Update User</h1>  
      <FormGroup className="form-control">  
        <input
          id="Name"
          name="Name"
          value= {name}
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
          value= {email} readOnly //make email not changeable.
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
          value= {password}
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
        value= {password}
        {...register("confirmPassword",
          {onChange:(e)=>setconfirmPassword(e.target.value)}
        )} //action onChange to set the confirmPassword and address the value of confirmPassward.
        type="password"
      />  
      <p className="error">{errors.confirmPassword?.message}</p>              
    </FormGroup>
      <Button className="button" color="primary">
        Update User
      </Button>
          </section> 
          </Form>
          </Col>
        </Row>    
      </Container>
    );
  
}
export default UpdateUser;