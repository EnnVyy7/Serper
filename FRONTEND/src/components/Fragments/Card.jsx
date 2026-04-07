import PropTypes from "prop-types";

export const Card = ({ children }) => {
  Card.propTypes = {
    children: PropTypes.node,
  };

  return (
    <>
      <div className="card mb-4">{children}</div>
    </>
  );
};

// eslint-disable-next-line no-unused-vars
function Header({ username, date }) {
  Header.propTypes = {
    username: PropTypes.string,
    date: PropTypes.string,
  };

  return (
    <div className="card">
      <h6 className="mb-0">{username}</h6>
      <small className="text-muted">5 Days Ago</small>
    </div>
  );
}

const Body = ({ children, username, attachments }) => {
  Body.propTypes = {
    children: PropTypes.node,
    username: PropTypes.string,
    attachments: PropTypes.array,
  };

  return (
    <div className="card-body">
      <div className="card-images mb-2 flex">
        {/* <img
          src="posts/5898d0f58275e829008b4842.webp"
          alt="image"
          className="w-100"
        /> */}

        {attachments.map((attachment) => {
          return (
            <img
              src={attachment.storage_path}
              alt="image"
              className="w-100 img-flex"
              key={attachment.id}
            />
          );
        })}
      </div>
      <p className="mb-0 text-muted">
        <b>
          <a href="{user-profile.html}">{username}</a>
        </b>{" "}
        {children}
      </p>
    </div>
  );
};

Card.Header = Header;
Card.Body = Body;
