import Navbar from "../components/Layouts/Navbar";
import axios from "axios";
import { useEffect, useState } from "react";
import { checkToken } from "../services/auth.service";
import { NameCard } from "../components/Fragments/NameCard";
import { Card } from "../components/Fragments/Card";
import { accept } from "../services/follow.service";

const token = localStorage.getItem("token");

export const HomePage = () => {
  useEffect(() => {
    checkToken(token);
  }, []);

  // const dataRef = useRef([]);
  const [data, setData] = useState([]);
  // const usersRef = useRef([]);
  const [users, setUsers] = useState([]);
  // const userRef = useRef([]);
  // eslint-disable-next-line no-unused-vars
  const [timeDifference, setTimeDifference] = useState("");
  // const followerRef = useRef([]);
  const [followers, setFollowers] = useState([]);

  // const userIsPrivate = useRef();
  const [userIsPrivate, setUserIsPrivate] = useState([]);

  const handleFollow = (username, event) => {
    event.preventDefault();

    accept(username, token, (status, res) => {
      if (status) {
        console.log(res);
      } else {
        console.log(res);
      }
    });
  };

  useEffect(() => {
    axios
      .get("http://127.0.0.1:8000/api/v1/posts", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      .then((response) => {
        // response.data.posts.forEach((post) => {
        //   dataRef.current.push(post);
        // });
        setData(response.data.posts);
        // console.log(dataRef.current);
      })
      .catch((error) => {
        console.log(error);
      });

    // axios
    // .get("http://127.0.0.1/backend/public/api/v1/following", {
    //   headers: {
    //     Authorization: `Bearer ${token}`,
    //   },
    // })
    // .then((response) => {
    //   // response.data.posts.forEach((post) => {
    //   //   dataRef.current.push(post);
    //   // });
    //   dataRef.current = response.data.following;
    //   console.log(dataRef.current);
    // })
    // .catch((error) => {
    //   console.log(error);
    // });

    axios
      .get("http://127.0.0.1:8000/api/v1/users", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      .then((response) => {
        setUsers(response.data.users.slice(0, 6));
      })
      .catch((error) => {
        console.log(error);
      });

    axios
      .get(
        `http://127.0.0.1:8000/api/v1/users/${localStorage.getItem(
          "username"
        )}/followers`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      )
      .then((response) => {
        setFollowers(
          response.data.followers.filter((follow) => follow.is_requested == 1)
        );
        // console.log(followerRef.current);
      })
      .catch((error) => {
        console.log(error);
      });

    axios
      .get(
        `http://127.0.0.1:8000/api/v1/users/${localStorage.getItem(
          "username"
        )}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      )
      .then((response) => {
        setUserIsPrivate(response.data.is_private);
        // console.log(userIsPrivate.current);
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);

  // useEffect(() => {
  //   // Fungsi untuk menghitung selisih waktu
  //   const calculateTimeDifference = () => {
  //     const now = new Date();
  //     const createdDate = new Date(dataRef.current.created_at);
  //     const diffInMs = now - createdDate;

  //     // Konversi milidetik ke hari, jam, menit, dan detik
  //     const diffInDays = Math.floor(diffInMs / (1000 * 60 * 60 * 24));

  //     setTimeDifference(`${diffInDays} days ago`);
  //   };

  //   // console.log(timeDifference);

  //   calculateTimeDifference();
  // }, []);

  // const calculateTimeDifference = (date) => {
  //   const now = new Date();
  //   const createdDate = new Date(date);
  //   const diffInMs = now - createdDate;

  //   // Konversi milidetik ke hari, jam, menit, dan detik
  //   const diffInDays = Math.floor(diffInMs / (1000 * 60 * 60 * 24));

  //   // console.log(diffInDays);

  //   setTimeDifference(`${diffInDays} days ago`);
  // };

  return (
    <>
      <Navbar></Navbar>;
      <main className="mt-5">
        <div className="container py-5">
          <div className="row justify-content-between">
            <div className="col-md-8">
              <h5 className="mb-3">News Feed</h5>

              {data.map((post) => {
                // calculateTimeDifference(post.created_at);

                return (
                  <Card key={post.id}>
                    <Card.Header
                      username={post.user.username}
                      date={timeDifference}
                    />
                    <Card.Body
                      username={post.user.username}
                      attachments={post.attachments}
                    >
                      {post.caption}
                    </Card.Body>
                  </Card>
                );
              })}
            </div>
            <div className="col-md-4">
              {userIsPrivate == 1 ? (
                <div className="request-follow mb-4">
                  <h6 className="mb-3">Follow Requests</h6>
                  <div className="request-follow-list">
                    <div className="card mb-2">
                      {followers.map((follower) => {
                        return (
                          <div
                            className="card-body d-flex align-items-center justify-content-between p-2"
                            key={follower.id}
                          >
                            <a href="/">@{follower.username}</a>
                            <a
                              href="#"
                              onClick={() => {
                                handleFollow(follower.username, event);
                              }}
                              className="btn btn-primary btn-sm"
                            >
                              Confirm
                            </a>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              ) : (
                <div></div>
              )}

              <div className="menu-explore">
                <h6 className="mb-3">Explore People</h6>
                <div className="explore-people-list">
                  {users.map((user) => {
                    return <NameCard key={user.id}>{user.username}</NameCard>;
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
};
