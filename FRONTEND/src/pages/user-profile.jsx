import { useParams } from "react-router-dom";
import Navbar from "../components/Layouts/Navbar";
import axios from "axios";
import { useEffect, useState } from "react";
// import { follow } from "../services/follow.service";
import { Profile } from "../components/Layouts/Profile";
import { checkToken } from "../services/auth.service";

const UserProfile = () => {
  checkToken(localStorage.getItem("token"));
  // const token = localStorage.getItem("token");
  const { username } = useParams();
  const [user, setUser] = useState([]);
  const [followers, setFollowers] = useState([]);
  const [following, setFollowing] = useState([]);
  const [posts, setPosts] = useState([]);

  // const handlefollow = (username, event) => {
  //   event.preventDefault();

  //   follow(username, token, (status, res) => {
  //     if (status) {
  //       console.log(res);
  //     } else {
  //       console.log(res);
  //     }
  //   });
  // };

  useEffect(() => {
    axios
      .get(`http://127.0.0.1:8000/api/v1/users/${username}`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      })
      .then((response) => {
        setUser(response.data);
        setPosts(response.data.posts);
        console.log(user);
      })
      .catch((error) => {
        console.log(error);
      });

    axios
      .get(`http://127.0.0.1:8000/api/v1/users/${username}/followers`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      })
      .then((response) => {
        // console.log(response.data);
        setFollowers(response.data.followers);
      })
      .catch((error) => {
        console.log(error);
      });

    axios
      .get(`http://127.0.0.1:8000/api/v1/following`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      })
      .then((response) => {
        // console.log(response.data);
        setFollowing(response.data.following);
        console.log(following);
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);

  if (user.is_your_account) {
    window.location.href = "/myprofile";
  }

  return (
    <>
      <Navbar></Navbar>

      <main className="mt-5">
        <div className="container py-5">
          <div className="px-5 py-4 bg-light mb-4 d-flex align-items-center justify-content-between">
            <Profile
              full_name={user.full_name}
              username={user.username}
              bio={user.bio}
              followers={followers}
              following={following}
              followers_count={user.followers_count}
              following_count={user.following_count}
              posts_count={user.posts_count}
              status={user.following_status}
              is_private={user.is_private}
            />
          </div>

          <div className="row justify-content-center">
            {/* {user} */}

            {/* {user.is_private === 0 &&
              posts.map((post) => {
                return (
                  <div className="col-md-4" key={post.id}>
                    <div className="card mb-4">
                      <div className="card-body">
                        <div className="card-images mb-2">
                          {post.attachments.map((attachment) => {
                            return (
                              <img
                                src={attachment.storage_path}
                                alt="image"
                                className="w-100"
                                key={attachment.id}
                              />
                            );
                          })}
                        </div>
                        <p className="mb-0 text-muted">{post.caption}</p>
                      </div>
                    </div>
                  </div>
                );
              })} */}

            {(user.is_private === 1 && user.following_status === "following") ||
            user.is_private === 0 ? (
              posts.map((post) => {
                return (
                  <div className="col-md-4" key={post.id}>
                    <div className="card mb-4">
                      <div className="card-body">
                        <div className="card-images mb-2">
                          {post.attachments.map((attachment) => {
                            return (
                              <img
                                src={attachment.storage_path}
                                alt="image"
                                className="w-100"
                                key={attachment.id}
                              />
                            );
                          })}
                        </div>
                        <p className="mb-0 text-muted">{post.caption}</p>
                      </div>
                    </div>
                  </div>
                );
              })
            ) : (
              <div className="card py-4">
                <div className="card-body text-center">
                  &#128274; This account is private
                </div>
              </div>
            )}

            {/* {user.is_private === 1 && (
              <div className="card py-4">
                <div className="card-body text-center">
                  &#128274; This account is private
                </div>
              </div>
            )} */}

            {/* {posts.map((post) => {
              return (
                <div className="col-md-4" key={post.id}>
                  <div className="card mb-4">
                    <div className="card-body">
                      <div className="card-images mb-2">
                        {post.attachments.map((attachment) => {
                          return (
                            <img
                              src={attachment.storage_path}
                              alt="image"
                              className="w-100"
                              key={attachment.id}
                            />
                          );
                        })}
                      </div>
                      <p className="mb-0 text-muted">{post.caption}</p>
                    </div>
                  </div>
                </div>
              );
            })} */}
          </div>
        </div>
      </main>
    </>
  );
};

export default UserProfile;
