import React from "react";
import { Spinner } from "react-bootstrap";

// loading component
const Loading = () => {
  return (
    <div className="loading-container">
      <Spinner animation="border" role="status" variant="primary">
        <span className="sr-only"></span>
      </Spinner>
      <p className="loading-text">Loading...</p>
    </div>
  );
};

export default Loading;
