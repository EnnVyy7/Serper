import axios from "axios";

export const accept = (username, token, callback) => {
  const data = [];
  axios
    .post(`http://127.0.0.1:8000/api/v1/users/${username}/accept`, data, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
    .then((response) => {
      callback(true, response.data);
    })
    .catch((error) => {
      callback(false, error);
    });
};

export const follow = (username, token, callback) => {
  const data = [];

  axios
    .post(`http://127.0.0.1:8000/api/v1/users/${username}/follow`, data, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
    .then((response) => {
      callback(true, response.data);
    })
    .catch((error) => {
      callback(false, error);
    });
};

export const unfollow = (username, token, callback) => {
  axios
    .delete(`http://127.0.0.1:8000/api/v1/users/${username}/unfollow`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
    .then((response) => {
      callback(true, response.data);
    })
    .catch((error) => {
      callback(false, error);
    });
};
