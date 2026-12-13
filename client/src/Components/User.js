import defaultUser from "../Images/user.png";
import { useSelector } from "react-redux";
import Location from "./Location";
const User = () => {
const user = useSelector((state) => state.users.users);
//profile pic 
const PicURL = user?.profilePict?`http://localhost:3001/uploads/${user.profilePict}` : defaultUser;
  return (
    <div>
      <img src={PicURL} className="userImage"></img>
      <p>
        <b>{user?.name}</b>
        <br/>
        {user?.email}
        <br>
        </br>
        <Location />
      </p>
    </div>
  );
};

export default User;
