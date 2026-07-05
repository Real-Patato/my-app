"use client"; // Tells Next.js to run this safely on the client side

import { useState } from "react";

export default function TodoPage() {
  const [list, setList] = useState<string[]>([]);
  const [inputValue, setInputValue] = useState("");

  const handleAdd = () => {
    if (inputValue.trim() === "") return;
    setList([...list, inputValue]);
    setInputValue(""); // Clear the input field
  };

  const handleDelete = (indexToRemove: number) => {
    setList(list.filter((_, index) => index !== indexToRemove));
  };

  return (
    <div className="p-8 max-w-md mx-auto container">
      {/* Input Section */}
      <div className="flex gap-2 mb-4">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          className="border p-2 rounded w-full text-black"
          placeholder="Add a task..."
        />
        <button onClick={handleAdd} className="bg-green-600 text-white px-4 py-2 rounded">
          Add
        </button>
      </div>

      {/* Rendered List Section */}
      <div className="flex flex-col gap-4">
        {list.map((item, index) => (
          <div key={index} className="flex flex-row flex-grow border-gray-400 py-2 px-2 items-center rounded-md bg-gray-500/40">
            <div className="text-[20px] w-60 text-white">{item}</div>
            
            <button 
              onClick={() => handleDelete(index)} 
              className=" mr-2 text-center bg-red-700 rounded-md py-2 text-white w-16"
            >
             Delete
            </button>
            
            <button className=" bg-blue-400 rounded-md py-2 px-3 text-white w-16">
              Edit
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}