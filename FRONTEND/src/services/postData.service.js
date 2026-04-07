import axios from "axios";

export const createPost = (data, callback) => {
  axios
    .post("http://127.0.0.1:8000/api/v1/posts", data, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
      body: data,
    })
    .then((response) => {
      callback(true, response.data);
    })
    .catch((error) => {
      callback(false, error);
    });
};
