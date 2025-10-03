'use client';
import { useState } from 'react';
import { FaTrash } from 'react-icons/fa';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

export default function Tasks({ tasks, setTasks }) {
  const [tasksChecked, setTasksChecked] = useState([]);

  const handleTaskChecked = (index) => {
    if (tasksChecked.includes(index)) {
      setTasksChecked(tasksChecked.filter((i) => i !== index));
    } else {
      setTasksChecked([...tasksChecked, index]);
      toast.success(`Tâche numéro ${index + 1} terminée`);
    }
  };

  const handleDelete = (index) => {
    setTasks(tasks.filter((_, i) => i !== index));
    setTasksChecked(tasksChecked.filter((i) => i !== index));
  };

  return (
    <>
      <div
        className="flex flex-col gap-2 bg-gray-800 p-2 rounded overflow-auto"
        style={{ minHeight: '400px', maxHeight: '500px' }}
      >
        <ul className="flex flex-col gap-1">
          {tasks.map((v, index) => {
            return (
              <li key={index} className="bg-blue-400 py-1 px-2 rounded flex justify-between gap-1">
                <div className="flex items-center gap-1">
                  <CheckBox
                    index={index}
                    tasksChecked={tasksChecked}
                    handleTasksChecked={handleTaskChecked}
                  />
                  <label
                    htmlFor={`task-${index}`}
                    className={`
                      ${
                        tasksChecked.includes(index)
                          ? 'line-through text-red-700'
                          : 'text-white'
                      }
                    `}
                  >
                    {v}
                  </label>
                </div>
                <Delete index={index} taskDelete={handleDelete} />
              </li>
            );
          })}
        </ul>
      </div>
      <ToastContainer position="top-right" autoClose={3000} />
    </>
  );
}

function CheckBox({ index, tasksChecked, handleTasksChecked }) {
  return (
    <input
      type="checkbox"
      id={`task-${index}`}
      checked={tasksChecked.includes(index)}
      onChange={() => handleTasksChecked(index)}
    />
  );
}

function Delete({ index, taskDelete }) {
  return (
    <button
      type="button"
      className="text-white hover:text-white bg-red-400 hover:bg-red-600 p-1 rounded"
      onClick={() => taskDelete(index)}
    >
      <FaTrash />
    </button>
  );
}