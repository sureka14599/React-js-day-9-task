import React from "react";

const fruits = ["Apple", "Banana", "Cherry", "Mango"];

function FruitsWithoutKeys() {
  return (
    <>
      <p>
        This list is intentionally rendered without keys, so React will show a
        warning in the console.
      </p>
      <ul>
        {fruits.map((fruit) => (
          <li>{fruit}</li>
        ))}
      </ul>
    </>
  );
}

export default FruitsWithoutKeys;
