/**
 * 
 */
'use client';
import { useState } from 'react';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

export default function AddForm({ placeholder, tasks, setTasks }) {
  const [taskEdit, setTaskEdit] = useState('');

  const handleEdition = (e) => {
    setTaskEdit(e.target.value);
  };

  const handleSubmit = (e) => {
    try{
      e.preventDefault();
      setTasks([...tasks, taskEdit]);
      setTaskEdit('');
      toast.success("Tâche ajoutée avec succès");
    }catch(e){
      toast.error(e.data.error);
    }
  };

  return (
    <form className="flex flex-col gap-2" onSubmit={handleSubmit}>
      <input
        type="text"
        className="text-sm py-2 px-3 w-full rounded shadow-md"
        placeholder={placeholder}
        onChange={handleEdition}
        value={taskEdit}
      />
      <div className="flex justify-center">
        <button
          type="submit"
          className={`bg-blue-400 text-white text-sm py-1 px-5 rounded
          ${taskEdit.trim() === '' ? "bg-gray-400 cursor-not-allowed" : "hover:bg-blue-500"}`}
          disabled={taskEdit.trim() === ''}
        >
          Ajouter
        </button>
      </div>
    </form>
  );
}
