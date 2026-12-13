import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate} from "react-router-dom";
import { useEffect, useState } from "react";
import { getPosts, deletePost } from "../Features/PostSlice";
import { Button, Table } from "reactstrap";
import moment from "moment";
const Posts = () => {
  const posts = useSelector((state) => state.posts.posts);
  const email = useSelector((state) => state.users.users.email);
  const uerId = useSelector((state) => state.users.users._id);

  const navigate = useNavigate();
  const dispatch = useDispatch();

  //Delete Post
  const handleDeletePost = (postId) => { //when click delete button this function is invoked
    dispatch(deletePost(postId)); //here the parameter postId which we have written it in PostSlice it should be here also
  };

  //useEffect function , dispatch the getPosts action so that all posts retrieved when the page loads
  //so when the page loads it's refreshing and automatically displaying the posts
  useEffect(() => {
    dispatch(getPosts());
  }, []);
  return (
    <div className="postsContainer">
      <h1>Display Posts</h1>
      <Table className="table table-striped">
        <thead></thead>
        <tbody>
          {posts.map((post) => ( //map used becuase the post comes from an array //tr means one row in the table
            <tr key={post._id}> {/*id comes automatically from MongoDB*/}
              {/*Ensure to add unique key for each row*/}
              <td>{post.email}</td>
              <td>
                <p>{moment(post.createdAt).fromNow()}</p>
                {post.postMsg}
              </td>
              <td>
                {/*This condition compares the current user's email with the post
                owner's email. If they match, the Delete button is displayed; otherwise,
                it remines hidden*/}
                {email === post.email && ( //email is the email id and post.email is the email id of posted message
                <Button color="danger" 
                 onClick={() => handleDeletePost(post._id)}>
                  Delete
                </Button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
    </div> /* End of posts */
  );
};

export default Posts;
