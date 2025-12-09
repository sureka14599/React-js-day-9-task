import React from "react";

const fruits = ["Apple", "Banana", "Cherry", "Mango"];

function FruitsWithKeys() {
  return (
    <ul>
      {fruits.map((fruit) => (
        <li key={fruit}>{fruit}</li>
      ))}
    </ul>
  );
}

export default FruitsWithKeys;
