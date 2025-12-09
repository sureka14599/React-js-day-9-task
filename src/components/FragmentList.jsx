import React from "react";

const items = ["Item One", "Item Two", "Item Three"];

function FragmentList() {
  return (
    <ul>
      {items.map((item, index) => (
        <React.Fragment key={index}>
          <li>{item}</li>
        </React.Fragment>
      ))}
    </ul>
  );
}

export default FragmentList;
