import React from "react";
import FragmentIntro from "./components/FragmentIntro";
import BasicFragment from "./components/BasicFragment";
import ShorthandFragment from "./components/ShorthandFragment";
import FragmentList from "./components/FragmentList";
import StyledWithFragments from "./components/StyledWithFragments";
import KeysNote from "./components/KeysNote";
import FruitsWithKeys from "./components/FruitsWithKeys";
import FruitsWithoutKeys from "./components/FruitsWithoutKeys";
import UsersWithIndexKeys from "./components/UsersWithIndexKeys";
import UsersWithIdKeys from "./components/UsersWithIdKeys";
import TableRowsWithFragment from "./components/TableRowsWithFragment";
import EvenNumbersList from "./components/EvenNumbersList";
import NestedListWithKeys from "./components/NestedListWithKeys";

function App() {
  return (
    <div className="app-container">
      <div className="task-section">
        <h2>1. Introduction to React.Fragment</h2>
        <FragmentIntro />
      </div>

      <div className="task-section">
        <h2>2. Basic Fragment Example</h2>
        <BasicFragment />
      </div>

      <div className="task-section">
        <h2>3. Shorthand Fragment Syntax</h2>
        <ShorthandFragment />
      </div>

      <div className="task-section">
        <h2>4. Fragment with List</h2>
        <FragmentList />
      </div>

      <div className="task-section">
        <h2>5. Styling without Extra Divs</h2>
        <StyledWithFragments />
      </div>

      <div className="task-section">
        <h2>6. Keys in List Rendering (Note)</h2>
        <KeysNote />
      </div>

      <div className="task-section">
        <h2>7. Basic List with Keys</h2>
        <FruitsWithKeys />
      </div>

      <div className="task-section">
        <h2>8. List without Keys (Warning)</h2>
        <FruitsWithoutKeys />
      </div>

      <div className="task-section">
        <h2>9. Dynamic List with Index Keys</h2>
        <UsersWithIndexKeys />
      </div>

      <div className="task-section">
        <h2>10. List with Unique ID Keys</h2>
        <UsersWithIdKeys />
      </div>

      <div className="task-section">
        <h2>11. Fragment with Table Rows</h2>
        <TableRowsWithFragment />
      </div>

      <div className="task-section">
        <h2>12. Map List with Conditional Rendering</h2>
        <EvenNumbersList />
      </div>

      <div className="task-section">
        <h2>13. Nested List with Keys</h2>
        <NestedListWithKeys />
      </div>
    </div>
  );
}

export default App;
