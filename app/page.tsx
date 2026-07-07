"use client"; // Tells Next.js to run this safely on the client side

import { useRef, useState } from "react";

export default function TodoPage() {
  const [list, setList] = useState<string[]>([]);
  const [editIndex, setEditIndex] = useState(-1);
  const [task, setEditText] = useState<string>("");

  const inputRef = useRef<HTMLInputElement>(null)

  const handleAdd = () => {
    if (!inputRef.current) return;
    if (inputRef.current.value.trim() === "") return;
    setList([...list, inputRef.current.value]);
    inputRef.current.value="";
  };


  const handleDelete = (indexToRemove: number) => {
    setList(list.filter((_, index) => index !== indexToRemove));
  };

  const handleEdit = (indexToEdit: number) => {
    setEditIndex(indexToEdit);
  }
  
  

  const handleSave = (indexToSave: number) => {
    if(task.trim() === "" ){setEditIndex(-1); return;}
    setList(list.map((item, index) => index === indexToSave ? task : item));
    setEditIndex(-1);
    setEditText("");
  }

  return (
    <div className="p-8 max-w-md mx-auto container">
      <div className="text-green-700 text-[50px] text-center font-bold">Geeksforgeeks</div>
      <div className="font-bold text-[50px] text-black text-center">Todo list</div>
      <div className="flex gap-2 mb-4">
        <input
        
          type="text"
          id="input"
          ref = {inputRef}
          className="border p-2 rounded w-full text-black"
          placeholder="Add a task..."
        />
        <button onClick={handleAdd} className="bg-green-600 text-white px-4 py-2 rounded">
          Add
        </button>
      </div>

     
      <div className="flex flex-col gap-4">
        {list.map((item, index) => (
          <div key={index} className="flex flex-row border-gray-400 items-center py-2 px-2 rounded-md bg-gray-500/40">
           {editIndex===index ? 
            (
              <>
              <input className="text-[20px] w-60 text-white" 
              placeholder ={item} 
              value={task} 
              onChange={(e) => setEditText(e.target.value)}
              />
              
              
              <button 
                onClick={() => handleSave(index)} 
                className=" mr-2 text-center ml-auto bg-blue-700 rounded-md py-2 text-white w-16"
              >
              Save
              </button>
              </> 
            ) : ( 
              <>
              <div className="text-[20px] w-60 text-white">{item}</div>
              
              <button 
                onClick={() => handleDelete(index)} 
                className=" mr-2 text-center bg-red-700 rounded-md py-2 text-white w-16"
              >
              Delete
              </button>
              
              <button className=" bg-blue-400 rounded-md py-2 px-3 text-white w-16"
                onClick={() =>{
                  handleEdit(index);
                  setEditText(item);
                }}
                
              >
                Edit
              </button>
              </> 
           )
          }
          </div>
        ))}
      </div>
    </div>
  );
}