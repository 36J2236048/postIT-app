import { Form, FormGroup, Input, Label, Button, Container, Row, Col} from "reactstrap";
import User from "./User";
import { useState } from "react";
import { useSelector } from "react-redux";
import { updateUserProfile } from "../Features/UserSlice";
import {useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";

const Profile = () => {
  //retreive the user detials from redux store.  
  const user = useSelector((state) => state.users.users); //retieve data from store 
  
  const [userName, setUserName] = useState("");
  const [pwd, setpwd] = useState("");
  const [confirmPassword, setconfirmPassword] = useState("");
  const [profilePict, setprofilePict] = useState(null);

  const navigate = useNavigate();
  const dispatch = useDispatch();

  //create a useEffect function
  useEffect(() => {
    if (user) {
      setUserName(user.name || ""); //take the name from user.name
      setpwd(""); //remove this user.password || "" to prevent error happening
      setconfirmPassword("");
    }
  }, [user]);

  const handleFileChange = (event) => { //to handle upload file
      //use e.target.files[0] to get the file itself
      const file = event.target.files[0]; //file name comes to this variable
      if (file) {
        setprofilePict(file);
      }
    };

  //function to handle updating the user profile
  const handleUpdate = async (event) => {
    //prevent the defualt form submission behavior 
    event.preventDefault();

    if (!user) {
      alert("Please login again");
      return;
    }

    if (pwd && pwd !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    //function to handle file input change
    try {

      let imageData = null;

      if (profilePict) {
        imageData = await new Promise((resolve, reject) => {
          const reader = new FileReader();
          reader.readAsDataURL(profilePict);
          reader.onload = () => resolve(reader.result);
          reader.onerror = reject;
        });
      }

      const userData = {
      email: user.email, //retrieve email from redux store
      name: userName, //retrieve username from the variable in the update profile from
      password:pwd, //retrieve password from the variable in the update profile from
      profilePict: imageData, //retrieve profilePic from the variable in the update profile from
    }
    await dispatch(updateUserProfile(userData)).unwrap();
    alert("Profile updated successfully!");
    navigate("/profile");

    } catch (error) {
      console.error("Profile update error:", error); 
      alert(error || "Unable to update profile");    
    }
  };

  //checking user
  if (!user) {
    return <p>Please login to view your profile.</p>;
  }

  return (
    <Container fluid>
    <h1>Profile</h1>
    <Row>
      <Col md={2}>
      <User />
      </Col>
      <Col md={4}>
      <h5>Update Profile</h5>

      <Form onSubmit={handleUpdate}>
        <FormGroup>
          <Label>Profile Picture</Label>
          <input 
          type="file" 
          name="profilePic" 
          accept="image/*"
        onChange={handleFileChange}
        /> 
        </FormGroup>
        
         <FormGroup>
          <Label for="name">Name</Label>
              <input
                id="name"
                name="name"
                placeholder="Name..."
                type="text"
                value={userName}
                onChange={(e) => setUserName(e.target.value)}
              /> 
            </FormGroup>

            <FormGroup>
          <Label for="password"> New Password</Label>
              <input
                id="password"
                name="password"
                placeholder="Password..."
                type="password"
               
                onChange={(e) => setpwd(e.target.value)}
              /> 
            </FormGroup>

            <FormGroup>
          <Label for="confirmPassword">New Confirm Password</Label>
              <input
                id="confirmPassword"
                name="confirmPassword"
                placeholder="confirm Password..."
                type="password"
                
                onChange={(e) => setconfirmPassword(e.target.value)}
              /> 
            </FormGroup>

             <FormGroup>
            <Button color="primary" className="button">
              Update Profile
            </Button>
            </FormGroup>

            
      </Form>
      </Col>
    </Row>
    
    </Container>
  );
};

export default Profile;
