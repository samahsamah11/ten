import React from "react";

function Fankshn({ name = "Guest" }) {
  return (
    <h2 style={{ color: "blue", fontSize: "28px", fontWeight: "bold" }}>
      Hello, {name}! Welcome to the React training.
    </h2>
  );
}

export default Fankshn;