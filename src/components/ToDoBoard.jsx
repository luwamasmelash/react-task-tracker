import React, { useEffect, useState } from 'react'
import { EditTask } from './EditTask'
import { useDrag } from 'react-dnd';
import { duration } from '@mui/material';

export const ToDoBoard = ({ task, index, 
    taskList, setTaskList}) => {

        const [time, setTime] = useState(task.duration);
        const [running, setRunning] = useState(false);
        const [{isDragging}, drag] = useDrag(() => ({
            type: "todo",
            item: {
                id: index,
                projectName: task.projectName,
                taskDescription: task.taskDescription,
                timestamp: task.timestamp,
                duration: task.duration
            },
            collect: (monitor) => ({
                isDragging: !!monitor.isDragging(),
            })
        }))

        useEffect(() => {
            let interval;
            if(running){
                interval = setInterval(() => {
                    setTime((prevTime) => prevTime + 10);
                }, 10)
            }else if(!running) {
                clearInterval(interval);
            }
            return () => clearInterval(interval);
        },[running])

        const handleStop = () => {
            setRunning(false);

            let taskIndex = taskList.indexOf(task);
            taskList.splice(taskIndex, 1, {
                projectName: task.projectName,
                taskDescription: task.taskDescription,
                timestamp: task.timestamp,
                duration: time
            })

            localStorage.setItem("taskList", JSON.stringify(taskList));
            window.location.reload();
        }
 
        const handleDelete = (itemID) =>{
            let removeIndex = taskList.indexOf(task);
            taskList.splice(removeIndex, 1);
            localStorage.setItem("taskList", JSON.stringify(taskList));
            window.location.reload();
            // setTaskList((currentTask => currentTask.filter(
            //     todo => todo.id !== itemID
            // )))
        }


    return (
        <div 
        className='flex flex-col items-start 
        justify-start bg-white my-4 ml-6 py-4 px-6 
        w-3/4 max-w-lg' ref={drag}>
            <div className='w-full flex flex-row justify-between'>
                <p className='font-semibold text-xl'>{task.projectName}</p>
                <EditTask key={new Date().getTime()} task={task} index={index} taskList={taskList} setTaskList={setTaskList} />
            </div>

            <p className='text-lg py-2'>
                {task.taskDescription}
            </p>
            <div className='w-full flex flex-row items-center justify-evenly'>
                <div className='text-xl font-semibold py-4'>
                    <span>
                        {("0" + Math.floor((time / 3600000) % 24)).slice(-2)}:
                    </span>

                    {/* Minutes */}
                    <span>
                        {("0" + Math.floor((time / 60000) % 60)).slice(-2)}:
                    </span>

                    {/* Seconds */}
                    <span>
                        {("0" + Math.floor((time / 1000) % 60)).slice(-2)}:
                    </span>

                    {/* Milliseconds */}
                    <span className='text-sm'>
                        {("0" + Math.floor((time / 10) % 100)).slice(-2)}
                    </span>
                </div>
                <div className='w-1/3 max-w-sm flex flex-row justify-evenly gap-2'>
                {running ? (
                    <button
                    onClick={handleStop}
                     className='border rounded-lg py-1 px-3'>
                        Stop
                    </button>
                ) : (
                    <button
                    onClick={() =>{setRunning(true)}}
                     className='border rounded-lg py-1 px-3'>
                        Start
                    </button>
                )}
                <button 
                className='border rounded-lg py-1 px-3'
                onClick={() => {setTime(0)}}
                >
                    Reset
                </button>.
                </div>
            </div>
            <div className='w-full flex flex-row justify-center'>
                <button
                onClick={handleDelete}
                 className='bg-red-500 text-white 
                 text-sm uppercase font-semibold py-1.5
                 px-3 mt-6 mb-1 rounded-lg cursor-pointer
                 hover:bg-red-400'>
                    Delete
                </button>
            </div>
        </div>
    )
}