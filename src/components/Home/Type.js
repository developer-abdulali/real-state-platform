import React from "react";
import Typewriter from "typewriter-effect";
// type function
function Type() {
  return (
    <Typewriter
      options={{
        strings: [
          "FullStack Developer",
          "Software Developer",
          "React JS Developer",
          "Next JS Developer",
          "Frontend Web Developer",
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
