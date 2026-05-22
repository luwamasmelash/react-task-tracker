
import React, { useEffect, useState } from 'react'
import { AddTask } from './components/AddTask'
import { ToDoBoard } from './components/ToDoBoard';
import { useDrop } from 'react-dnd';

export const App = () => {
  const [taskList, setTaskList] = useState([]);
  const [completed, setComleted] = useState([]);

  useEffect(() => {
    let taskArray = localStorage.getItem("taskList");

    if (taskArray) {
      setTaskList(JSON.parse(taskArray))
    }
  }, [])

  const [{ isOver}, drop] = useDrop(()=>({
    accept: "todo",
    drop: (item) => addToCompleted(item.id, item.projectName, item.taskDescription,
      item.timestamp, item.duration
    ),
    collect: (monitor) => ({
      isOver: !!monitor.isOver(),
    })
  }))

  const addToCompleted = (id, projectName, taskDescription,
    timestamp, duration
  ) => {
     
    const moveTask = taskList.filter((task) => id === task)

    setComleted((completed) => [...completed, {moveTask, projectName, 
      taskDescription, timestamp, duration 
    }])

  }


  return (
    <>
      <h1 className='text-2xl font-bold py-4 pl-6'>The Task Tracker</h1>
      <p className='text-xl pl-6'>HI there</p>
      <div className='flex flex-row items-center'>
        <p className='text-xl pl-6'>Click</p>
        <AddTask taskList={taskList} setTaskList={setTaskList} />
        <p className='text-xl my-3'>to add a new task</p>
      </div>
      <div className='flex flex-row'>
        <div className='w-full'>
          <h2 className='ml-6 text-xl font-semibold w-3/4 max-w-lg py-1 px-4 bg-gray-200'>To Do:</h2>
          <div className='mt-6 flex flex-col-reverse'>
          {taskList.map((task, i) =>
            <ToDoBoard key={i} task={task} index={i} taskList={taskList} setTaskList={setTaskList} />
          )}
          </div>
        </div>
        <div className='w-full flex flex-col' ref={drop}>
          <h2 className='ml-6 text-xl font-semibold w-3/4 
         max-w-lg py-1 px-4 bg-gray-200'>
            Completed Tasks
          </h2>
          {completed.map((task, i) =>
            <ToDoBoard key={i} task={task} index={i} taskList={taskList} setTaskList={setTaskList} />
          )}
        </div>
      </div>
    </>
  )
}
