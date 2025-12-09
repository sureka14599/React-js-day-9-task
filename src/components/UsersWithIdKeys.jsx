import React from "react";

const userObjects = [
  { id: 101, name: "John" },
  { id: 102, name: "Sara" },
  { id: 103, name: "Alex" },
  { id: 104, name: "Ravi" }
];

function UsersWithIdKeys() {
  return (
    <>
      <p>This list uses each user&apos;s unique id as the key.</p>
      <ul>
        {userObjects.map((user) => (
          <li key={user.id}>
            {user.id} - {user.name}
          </li>
        ))}
      </ul>
    </>
  );
}

export default UsersWithIdKeys;
