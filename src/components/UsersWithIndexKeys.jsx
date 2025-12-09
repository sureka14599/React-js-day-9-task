import React from "react";

const users = ["John", "Sara", "Alex", "Ravi"];

function UsersWithIndexKeys() {
  return (
    <>
      <p>
        This list uses the array index as the key. This can be acceptable for
        static lists that never reorder.
      </p>
      <ul>
        {users.map((user, index) => (
          <li key={index}>{user}</li>
        ))}
      </ul>
    </>
  );
}

export default UsersWithIndexKeys;
