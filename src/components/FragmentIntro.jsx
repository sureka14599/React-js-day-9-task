import React from "react";

function FragmentIntro() {
  return (
    <React.Fragment>
      <p>
        React.Fragment lets you group multiple child elements without adding an
        extra wrapper element to the DOM.
      </p>
      <p>
        It is useful when JSX must return a single parent element, but you do
        not want additional divs or nodes in the rendered HTML.
      </p>
    </React.Fragment>
  );
}

export default FragmentIntro;
