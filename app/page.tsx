'use client';
import { useState } from 'react';
import Tasks from './components/tasks.jsx';
import AddForm from './components/addForm.jsx';

export default function App() {
  const [tasks, setTasks] = useState([]);

  var date = new Date().toDateString();
  return (
    <>
      <div className="w-screen h-screen flex flex-col bg-gray-800">
        <div className="w-full flex justify-between items-center px-3 py-3">
          <h3 className="text-2xl font-bold text-white">ToDo App</h3>
          <p className="text-white">{date}</p>
        </div>
        <div className=" flex justify-center items-center h-full">
          <div className="bg-slate-700 w-full max-w-md rounded shadow-lg p-3 flex flex-col gap-4">
            <h3 className="text-center text-white text-1xl font-bold">ToDo List</h3>
            <Tasks tasks={tasks} setTasks={setTasks} />
            <AddForm
              placeholder={'Ajouter une tâche'}
              tasks={tasks}
              setTasks={setTasks}
            />
          </div>
        </div>
      </div>
    </>
  );
}
