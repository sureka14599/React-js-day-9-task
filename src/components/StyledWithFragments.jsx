import React from "react";

function StyledWithFragments() {
  return (
    <div className="styled-fragment-wrapper">
      <div className="styled-box primary">
        <>
          <h3>Primary Box</h3>
          <p>Styled as a primary block without extra inner wrappers.</p>
        </>
      </div>
      <div className="styled-box secondary">
        <React.Fragment>
          <h3>Secondary Box</h3>
          <p>Also uses fragments so only meaningful DOM nodes are rendered.</p>
        </React.Fragment>
      </div>
    </div>
  );
}

export default StyledWithFragments;
