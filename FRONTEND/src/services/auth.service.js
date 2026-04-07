import axios from "axios";
// import { jwtDecode } from "jwt-decode";

export const login = (data, callback) => {
  axios
    .post("http://127.0.0.1:8000/api/v1/auth/login", data)
    .then((response) => {
      callback(true, response.data.token);
    })
    .catch((error) => {
      callback(false, error);
    });
};

export const logout = () => {
  localStorage.removeItem("token");
};

export const register = (data, callback) => {
  axios
    .post("http://127.0.0.1:8000/api/v1/auth/register", data)
    .then((response) => {
      callback(true, response.data);
    })
    .catch((error) => {
      callback(false, error);
    });
};

export const checkToken = (token) => {
  if (token == null) {
    window.location.href = "/login";
  }
};

export const checkAuth = (token) => {
  token = localStorage.getItem("token");
  if (token != null) {
    window.location.href = "/myprofile";
  }
};
