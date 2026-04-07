import { useRef } from "react";
import { checkAuth, login } from "../services/auth.service";
import { Link } from "react-router-dom";

const token = localStorage.getItem("token");

export const LoginPage = () => {
  checkAuth(token);
  const messageRef = useRef();

  const handleLogin = (event) => {
    event.preventDefault();

    const data = {
      username: event.target.username.value,
      password: event.target.password.value,
    };
    login(data, (status, res) => {
      if (status) {
        localStorage.setItem("token", res);
        localStorage.setItem("username", data.username);
        window.location.href = "/myprofile";
      } else {
        messageRef.current = res.response.data.message;
        console.log(messageRef.current);
      }
    });
  };

  return (
    <>
      <nav className="navbar navbar-expand-lg bg-body-tertiary fixed-top">
        <div className="container">
          <a className="navbar-brand m-auto" href="index.html">
            Facegram
          </a>
        </div>
      </nav>

      <main className="mt-5">
        <div className="container py-5">
          <div className="row justify-content-center">
            <div className="col-md-5">
              <div className="card">
                <div className="card-header d-flex align-items-center justify-content-between bg-transparent py-3">
                  <h5 className="mb-0">Login</h5>
                </div>
                <div className="card-body">
                  <form onSubmit={handleLogin}>
                    <div className="mb-2">
                      <label htmlFor="username">Username</label>
                      <input
                        type="text"
                        className="form-control"
                        id="username"
                        name="username"
                      />
                    </div>

                    <div className="mb-3">
                      <label htmlFor="password">Password</label>
                      <input
                        type="password"
                        className="form-control"
                        id="password"
                        name="password"
                      />
                    </div>

                    <button type="submit" className="btn btn-primary w-100">
                      Login
                    </button>
                  </form>
                  {messageRef.current != null ? (
                    <p className="mt-4 text-danger">{messageRef.current}</p>
                  ) : (
                    <div></div>
                  )}
                </div>
              </div>

              <div className="text-center mt-4">
                Don`t have account? <Link to="/register">Register</Link>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
};
