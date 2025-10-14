import React, { useState, useCallback } from 'react';
import { TaskCard } from '@/components/mytask/TaskSection';
import TaskComment from '@/components/mytask/TaskComment';
import TaskDetail from '@/components/mytask/TaskDetail';

// Initial task data (used as initial state)
const initialMessages = [
  {
    id: 1,
    title: 'Zuoyi',
    comments: [
      {
        author: 'Alice',
        date: '10/02/2025',
        content: 'Initial draft completed. Need review.',
      },
      {
        author: 'Alice',
        date: '10/02/2026',
        content: 'Need review.',
      },
    ],
  },
  // ... Other tasks remain unchanged
  {
    id: 10,
    title: 'Meng',
    comments: [
      {
        id: 1,
        author: 'Sarah',
        date: '10/07/2025',
        content: 'Will focus on image optimization first.',
      },
    ],
  },
];

const InboxPage = () => {
  // Key: Convert tasks to a state variable instead of a static array
  const [tasks, setTasks] = useState(initialMessages);
  const [activeTaskId, setActiveTaskId] = useState(null);

  const onTaskClick = (taskId) => {
    setActiveTaskId(taskId);
  };

  // Get currently active task from state with safety check
  const activeTask = tasks.find((task) => task.id === activeTaskId) || null; 

  // Key: Use useCallback to memoize the callback (prevents unnecessary re-renders)
  const updateTaskComments = useCallback((taskId, newComments) => {
    setTasks(prevTasks => 
      prevTasks.map(task => 
        task.id === taskId 
          ? { ...task, comments: Array.isArray(newComments) ? newComments : [] }  // Add array check
          : task 
      )
    );
  }, []);
  
  return (
    <div className="flex space-x-2">
      {/*  */}
      <div 
        className="
        w-[25%] max-h-screen 
        space-y-2 rounded
        overflow-y-auto 
        thin-scrollbar  
        "
      >
        { 
          tasks.length === 0 ? 
          (<div className="flex items-center justify-center h-20 text-gray-500">No tasks</div>) :
          (tasks.map((task) => (
            <TaskCard 
              key={task.id} 
              task={task} 
              onCardClick={onTaskClick} 
              isActive={task.id === activeTaskId} 
            />
          )))
        }
      </div>
      {/*  */}
      <div className={`w-[75%] p-2 rounded ${activeTask === null ? "bg-blue-100" : "bg-blue-300"}`}>
        {/* Only render TaskComment when activeTask exists */}
        {activeTask && (
          <TaskComment 
            task={activeTask} 
            onUpdateComments={updateTaskComments} 
          />
        )}
        {!activeTask && (
          <div className="h-full flex items-center justify-center text-gray-500">
            Select a task to view and add comments
          </div>
        )}
      </div>
    </div>
  );
};

export default InboxPage;
