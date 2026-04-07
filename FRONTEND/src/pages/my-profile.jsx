import axios from "axios";
import Navbar from "../components/Layouts/Navbar";
import { useEffect, useRef, useState } from "react";
import { checkToken } from "../services/auth.service";

export const MyProfile = () => {
  const token = localStorage.getItem("token");
  checkToken(token);

  const [profile, setProfile] = useState([]);
  const followerRef = useRef([]);
  const followingRef = useRef([]);
  // const postsRef = useRef([]);
  const [posts, setPosts] = useState([]);

  useEffect(() => {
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
        setProfile(response.data);
        setPosts(response.data.posts);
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
        followerRef.current = response.data.followers;
        // console.log(followerRef.current);
      })
      .catch((error) => {
        console.log(error);
      });

    axios
      .get(`http://127.0.0.1:8000/api/v1/following`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      .then((response) => {
        followingRef.current = response.data.following;
        // console.log(followingRef.current);
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);

  console.log(posts);

  return (
    <>
      <Navbar></Navbar>

      <main className="mt-5">
        <div className="container py-5">
          <div className="px-5 py-4 bg-light mb-4 d-flex align-items-center justify-content-between">
            <div>
              <div className="d-flex align-items-center gap-2 mb-2">
                <h5 className="mb-0">{profile.full_name}</h5>
                <span>@{profile.username}</span>
              </div>
              <small className="mb-0 text-muted">{profile.bio}</small>
            </div>
            <div>
              <a href="/createpost" className="btn btn-primary w-100 mb-2">
                + Create new post
              </a>
              <div className="d-flex gap-3">
                <div>
                  <div className="profile-label">
                    <b>{profile.posts_count}</b> posts
                  </div>
                </div>
                <div className="profile-dropdown">
                  <div className="profile-label">
                    <b>{profile.followers_count}</b> followers
                  </div>
                  <div className="profile-list">
                    <div className="card">
                      <div className="card-body">
                        {followerRef.current.map((follower) => {
                          return (
                            <div className="profile-user" key={follower.id}>
                              <a href={`userprofile/${follower.username}`}>
                                @{follower.username}
                              </a>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>
                <div className="profile-dropdown">
                  <div className="profile-label">
                    <b>{profile.following_count}</b> following
                  </div>
                  <div className="profile-list">
                    <div className="card">
                      <div className="card-body">
                        {followingRef.current.map((following) => {
                          return (
                            <div className="profile-user" key={following.id}>
                              <a href={`userprofile/${following.username}`}>
                                @{following.username}
                              </a>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="row justify-content-center">
            {posts.map((post) => {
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
            })}
          </div>
        </div>
      </main>
    </>
  );
};
