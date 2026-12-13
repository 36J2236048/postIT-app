import React from "react"; // Ensure this line is present if necessary
import userImage from "../Images/user.png"; // Import a default user image
//sample page to test it in the vitest UI
//to run the test write in the client terminal nmp run test:ui to go to the vitest UI
const About = () => {
  return (
    <div>
      <h1 align="center">About this project</h1>
      <p>This project is developed by: Al-Zahraa.</p>
      <p>Email: 36J2236048@utas.edu.om</p>
      <img src={userImage} alt="devimage" className="userImage"/>
      <button>Contact developer</button>
    </div>
  );
};

export default About;
