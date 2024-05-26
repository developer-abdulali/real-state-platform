import React from "react";
import Typewriter from "typewriter-effect";
// type function
function Type() {
  return (
    <Typewriter
      options={{
        strings: [
          "MERN Stack Developer",
          "Software Engineer",
          "React js Developer",
          "Next js Developer",
          "Frontend Developer",
          "Backend Developer",
          "Open Source Contributor",
          "Freelancer",
        ],
        autoStart: true,
        loop: true,
        deleteSpeed: 50,
      }}
    />
  );
}

export default Type;
