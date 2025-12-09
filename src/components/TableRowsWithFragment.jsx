import React from "react";

const people = [
  { id: 1, firstName: "John", lastName: "Doe" },
  { id: 2, firstName: "Jane", lastName: "Smith" }
];

function TableRowsWithFragment() {
  return (
    <table>
      <thead>
        <tr>
          <th>First name</th>
          <th>Last name</th>
        </tr>
      </thead>
      <tbody>
        {people.map((person) => (
          <React.Fragment key={person.id}>
            <tr>
              <td>{person.firstName}</td>
              <td>{person.lastName}</td>
            </tr>
          </React.Fragment>
        ))}
      </tbody>
    </table>
  );
}

export default TableRowsWithFragment;
