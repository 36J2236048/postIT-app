import { Button, Input, Form, Container, Row, Col } from "reactstrap";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { savePost } from "../Features/PostSlice";
const SharePosts = () => {
  const [postMsg, setpostMsg] = useState(""); //create a variable to retrieve a data from textarea
  const navigate = useNavigate();
  const dispatch = useDispatch();
  //get the current value of the user email from redux store
  const email = useSelector((state) => state.users.users.email);
  //define handle post function which will be invoked when the user clicks the sharPost button
  const handlePost = async () => { //taking a value from the textarea and dispatch the hundlepost function
    //validate that postMsg is not empty
    if (!postMsg.trim()) { //trim to avoid space ,only text will come
      alert("Post message is required."); //display an alert or set an error state
      return; //Exit the fuction early if the validation fails    
    }
    const postData = {
      postMsg: postMsg,
      email: email,
    };
    dispatch(savePost(postData));//dispatch the savePost thunk from the Posts slice //go to postSlice
    setpostMsg(""); //clear the text area after posting
  };
  return (
    <>
    <Container>
      <Row>
        <Col>
           <Input
           id="Share"
           name="Share"
           placeholder="Share your thoughts..."
           type="textarea"
           value={postMsg}
           onChange={(e) =>setpostMsg(e.target.value)}
          /><br></br>
          <Button onClick={()=>handlePost()}>postIT</Button>
        </Col>
      </Row>
    </Container>
    </>
  );
};

export default SharePosts;
