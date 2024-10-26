import React from "react";
import { Spinner } from "react-bootstrap";

const Loading = () => {
  return (
    <div className="loading-container">
      <Spinner
        animation="border"
        role="status"
        className="custom-spinner"
        style={{
          borderColor: "#5A327B",
          borderRightColor: "transparent",
        }}
      >
        <span className="sr-only">Loading...</span>
      </Spinner>
      <p className="loading-text">Loading...</p>
    </div>
  );
};

export default Loading;
