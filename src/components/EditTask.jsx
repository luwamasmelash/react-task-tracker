import React, { useEffect } from 'react'
import { useState } from 'react'

export const EditTask = ({task,index,taskList,setTaskList}) => {
  const [editModal,setEditModal]=useState(false)
  const [projectName, setProjectName] = useState('');
  const [taskDescription, setTaskDescription] = useState('')

  useEffect(()=> {
    setProjectName(task.projectName);
    setTaskDescription(task.taskDescription)
  }, []);
  
  const handleChange = (e) => {
      const {name, value} = e.target;
      if( name === "projectName" ) setProjectName(value);
      if( name === "taskDescription" ) setTaskDescription(value)
  }
  
  const handleUpdate = (e) =>{
     e.preventDefault();
      let taskIndex= taskList.indexOf(task);
      taskList.splice(taskIndex, 1, {
        projectName: projectName,
        taskDescription: taskDescription,
        timestamp: task.timestamp,
        duration: task.duration,
      })
      localStorage.setItem("taskList", JSON.stringify(taskList));
      window.location.reload();
      setEditModal(false); 
  }
  
  return (
    <div>
      <button 
      className='bg-gray-400 text-white text-sm-uppercase font-semibold py-1.5 px-3
       rounded-lg' onClick={()=>setEditModal(true)}>Edit</button>
       {editModal?(
        <>
        <div className='flex items-center justify-center 
        overflow-x-hidden overflow-y-auto fixed inset-0 
        z-100 mt-40'>
            <div className='w-9/12 max-w-lg bg-white rounded-lg shadow-md relative flex flex-col'>
           <div className='flex flex-row justify-between p-5 border-b border-slate-200 rounded-t'>
            <h3 className='text-3xl font-semibold'>Update Task</h3>
            <button className='px-1 text-gray-400 float-right 
            text-3xl leading-none font-semibold block'
             onClick={() => setEditModal(false)}
            >
                X
            </button>
           </div>
           <form className='p-6'>
            <div>
                <label 
                htmlFor="project name"
                className='track-wide uppercase text-gray-700 
                text-xs font-semibold mb-2 block'
                >
                    Project Name
                </label>
             <input
             className='w-full bg-gray-200 text-gray-700 
             border border-gray-200 rounded py-3 px-4 mb-5 
             loading-tight focus:outline-none focus:bg-white'
              id='projext-name'
              name='projectName'
              type="text"
              placeholder='Project Name'
              value={projectName}
              onChange={handleChange}
              required
               />
            </div>
            <div>
                <label 
                htmlFor="project name"
                className='track-wide uppercase text-gray-700 
                text-xs font-semibold mb-2 block'
                >
                    Task Decription
                </label>
                <textarea
                  className='w-full bg-gray-200 text-gray-700 
                 border border-gray-200 rounded py-3 px-4 mb-5 
                loading-tight focus:outline-none focus:bg-white'
                  id='task-description'
                  name='taskDescription'
                  rows='5'
                  placeholder='Task discription'
                  value={taskDescription}
                  onChange={handleChange}
                 />
            </div>
           </form>
           <div className='flex justify-end p-6 border-t border-slate-200 rounded-b'>
            <button className='bg-blue-500 text-white 
            font-semibold uppercase text-sm px-6 py-3
             rounded hover:opacity-70'
             onClick={handleUpdate}
             >
                Update Task
            </button>
           </div>
           </div>
        </div>
       </>):null}
    </div>
  )
}