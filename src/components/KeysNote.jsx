import React from "react";

function KeysNote() {
  return (
    <>
      <p>
        In React lists, the key prop helps React identify which items have been
        added, removed, or updated when the list changes.
      </p>
      <p>
        Using stable, unique keys improves performance and prevents bugs when
        items are reordered or dynamically updated.
      </p>
    </>
  );
}

export default KeysNote;
