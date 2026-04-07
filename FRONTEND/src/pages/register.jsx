import { Link } from "react-router-dom";
import { checkAuth, register } from "../services/auth.service";

const token = localStorage.getItem("token");

export const RegisterPage = () => {
  checkAuth(token);

  const handleRegister = (event) => {
    event.preventDefault();
    const data = {
      full_name: event.target.full_name.value,
      username: event.target.username.value,
      password: event.target.password.value,
      bio: event.target.bio.value,
      is_private: event.target.is_private.checked,
    };
    register(data, (status, res) => {
      if (status) {
        localStorage.setItem("token", res.token);
        localStorage.setItem("username", data.username);
        window.location.href = "/myprofile";
      } else {
        console.log(res);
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
                  <h5 className="mb-0">Register</h5>
                </div>
                <div className="card-body">
                  <form onSubmit={handleRegister}>
                    <div className="mb-2">
                      <label htmlFor="full_name">Full Name</label>
                      <input
                        type="text"
                        className="form-control"
                        id="full_name"
                        name="full_name"
                      />
                    </div>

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

                    <div className="mb-3">
                      <label htmlFor="bio">Bio</label>
                      <textarea
                        name="bio"
                        id="bio"
                        cols="30"
                        rows="3"
                        className="form-control"
                      ></textarea>
                    </div>

                    <div className="mb-3 d-flex align-items-center gap-2">
                      <input
                        type="checkbox"
                        id="is_private"
                        name="is_private"
                      />
                      <label htmlFor="is_private">Private Account</label>
                    </div>

                    <button type="submit" className="btn btn-primary w-100">
                      Register
                    </button>
                  </form>
                </div>
              </div>

              <div className="text-center mt-4">
                Already have an account? <Link to="/login">Login</Link>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
};
