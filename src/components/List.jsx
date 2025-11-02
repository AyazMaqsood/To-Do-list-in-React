import React, { useState } from "react";
import "../App.css";

function List() {
  const [input, setInput] = useState("");
  const [data, setData] = useState([]);
  const [updateIndex, setUpdateIndex] = useState(null);

  const getInput = (event) => {
    setInput(event.target.value);
  };

  const getData = () => {
    if (input.trim() === "") return;

    if (updateIndex !== null) {
      const updatedData = [...data];
      updatedData[updateIndex] = input;
      setData(updatedData);
      setUpdateIndex(null);
    } else {
      setData([...data, input]);
    }
    setInput("");
  };

  const handleDelete = (index) => {
    const filterData = data.filter((_, id) => id !== index);
    setData(filterData);
  };

  const handleUpdate = (index) => {
    setInput(data[index]);
    setUpdateIndex(index);
  };

  return (
    <>
      <div className="container">
        <div className="textinput">
          <input
            type="text"
            placeholder="Enter your Task"
            onChange={getInput}
            value={input}
          />
          <button className="btn btn-warning" onClick={getData}>
            {updateIndex !== null ? "Update" : "Add"}
          </button>
        </div>
      </div>

      <div className="main mt-5">
        {data.map((item, index) => (
          <div className="textdata" key={index}>
            <input type="text" value={item} readOnly />
            <button id="delete" onClick={() => handleDelete(index)}>
              Delete
            </button>
            <button id="update" onClick={() => handleUpdate(index)}>
              Edit
            </button>
          </div>
        ))}
      </div>
    </>
  );
}

export default List;
