import React from "react";

const categories = [
  {
    id: "c1",
    name: "Fruits",
    items: [
      { id: "f1", label: "Apple" },
      { id: "f2", label: "Banana" }
    ]
  },
  {
    id: "c2",
    name: "Vegetables",
    items: [
      { id: "v1", label: "Carrot" },
      { id: "v2", label: "Potato" }
    ]
  }
];

function NestedListWithKeys() {
  return (
    <>
      <p>
        This nested list gives each outer category and inner item its own
        stable key.
      </p>
      <ul>
        {categories.map((category) => (
          <li key={category.id}>
            <strong>{category.name}</strong>
            <ul>
              {category.items.map((item) => (
                <li key={item.id}>{item.label}</li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </>
  );
}

export default NestedListWithKeys;
