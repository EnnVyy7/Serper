import propTypes from "prop-types";
import { follow, unfollow } from "../../services/follow.service";
// import { useState } from "react";

export const Profile = ({
  full_name,
  username,
  bio,
  posts_count,
  followers_count,
  following_count,
  followers,
  following,
  status,
  is_private,
}) => {
  Profile.propTypes = {
    full_name: propTypes.string,
    username: propTypes.string,
    bio: propTypes.string,
    posts_count: propTypes.number,
    followers_count: propTypes.number,
    following_count: propTypes.number,
    followers: propTypes.array,
    following: propTypes.array,
    status: propTypes.string,
    is_private: propTypes.number,
  };

  console.log(following);

  const token = localStorage.getItem("token");

  const handlefollow = (username, event) => {
    event.preventDefault();

    follow(username, token, (status, res) => {
      if (status) {
        console.log(res);
      } else {
        console.log(res);
      }
    });
  };

  const handleunfollow = (username, event) => {
    event.preventDefault();

    unfollow(username, token, (status, res) => {
      if (status) {
        console.log(res);
      } else {
        console.log(res);
      }
    });
  };

  return (
    <>
      <div>
        <div className="d-flex align-items-center gap-2 mb-1">
          <h5 className="mb-0">{full_name}</h5>
          <span>@{username}</span>
        </div>
        <small className="mb-0 text-muted">{bio}</small>
      </div>
      <div>
        {status === "following" && (
          <a
            href=""
            className="btn btn-secondary w-100 mb-2"
            onClick={() => {
              handleunfollow(username, event);
            }}
          >
            Following
            {/* {status === "following" && is_private === 1 && "Following"} */}
            {/* {is_private === 0 ? "Following" : "Requested"} */}
            {/* {is_private === 0 && "Following"} */}
            {/* {is_private === 1 && "Requested"} */}
          </a>
        )}

        {status === "requested" && (
          <a
            href=""
            className="btn btn-secondary w-100 mb-2"
            onClick={() => {
              handleunfollow(username, event);
            }}
          >
            Requested
          </a>
        )}

        {status === "not-following" && (
          <a
            href=""
            className="btn btn-primary w-100 mb-2"
            onClick={() => {
              handlefollow(username, event);
            }}
          >
            Follow
          </a>
        )}

        {/* : (
          <a
            href=""
            className="btn btn-primary w-100 mb-2"
            onClick={() => {
              handlefollow(username, event);
            }}
          >
            Follow
          </a>
        )} */}

        <div className="d-flex gap-3">
          <div>
            <div className="profile-label">
              <b>{posts_count}</b> posts
            </div>
          </div>
          <div className="profile-dropdown">
            <div className="profile-label">
              <b>{followers_count}</b> followers
            </div>
            {is_private === 0 && (
              <div className="profile-list">
                <div className="card">
                  <div className="card-body">
                    {followers.map((follower) => {
                      return (
                        <div className="profile-user" key={follower.id}>
                          <a href={`${follower.username}`}>
                            @{follower.username}
                          </a>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {is_private === 1 && status === "following" && (
              <div className="profile-list">
                <div className="card">
                  <div className="card-body">
                    {followers.map((follower) => {
                      return (
                        <div className="profile-user" key={follower.id}>
                          <a href={`${follower.username}`}>
                            @{follower.username}
                          </a>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {is_private === 1 && <></>}
          </div>
          <div className="profile-dropdown">
            <div className="profile-label">
              <b>{following_count}</b> following
            </div>
            {is_private === 0 && (
              <div className="profile-list">
                <div className="card">
                  <div className="card-body">
                    {following.map((following) => {
                      return (
                        <div className="profile-user" key={following.id}>
                          <a href={`${following.username}`}>
                            @{following.username}
                          </a>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {is_private === 1 && status === "following" && (
              <div className="profile-list">
                <div className="card">
                  <div className="card-body">
                    {following.map((following) => {
                      return (
                        <div className="profile-user" key={following.id}>
                          <a href={`${following.username}`}>
                            @{following.username}
                          </a>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {is_private === 1 && <></>}
          </div>
        </div>
      </div>
    </>
  );
};
