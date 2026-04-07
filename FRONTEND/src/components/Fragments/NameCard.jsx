import PropTypes from "prop-types";

export const NameCard = ({ children }) => {
  NameCard.propTypes = {
    children: PropTypes.node,
  };
  return (
    <div className="card mb-2">
      <div className="card-body p-2">
        <a href={"/userprofile/" + children}>@{children}</a>
      </div>
    </div>
  );
};
