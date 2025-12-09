import React from "react";

const numbers = [1, 2, 3, 4, 5, 6, 10, 11, 12];

function EvenNumbersList() {
  const evenNumbers = numbers.filter((n) => n % 2 === 0);

  return (
    <>
      <p>Only even numbers from the array are shown below.</p>
      <ul>
        {evenNumbers.map((n) => (
          <li key={n}>{n}</li>
        ))}
      </ul>
    </>
  );
}

export default EvenNumbersList;
