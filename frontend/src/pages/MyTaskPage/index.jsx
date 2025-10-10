import React, { useState } from 'react';
import {TaskCard} from '@/components/mytask/TaskSection';
import TaskComment from '@/components/mytask/TaskComment';
import TaskDetail from '@/components/mytask/TaskDetail';

// Initial task data (used as initial state)
const initialTasks = [
  {
    id: 1,
    title: 'Project Planning',
    description: 'Create initial project roadmap and timeline',
    details: {
      priority: 'High',
      status: 'In Progress',
      dateAdded: '10/01/2025',
      deadline: '10/15/2025',
      participants: 'Alice, Bob',
    },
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
    title: 'Performance Optimization',
    description: 'Optimize frontend load times and API response speeds',
    details: {
      priority: 'Low',
      status: 'Not Started',
      dateAdded: '10/05/2025',
      deadline: '11/20/2025',
      participants: 'Sarah, Tom',
    },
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

const MyTaskPage = () => {
  // Key: Convert tasks to a state variable instead of a static array
  const [tasks, setTasks] = useState(initialTasks);
  const [activeTaskId, setActiveTaskId] = useState(null);

  const onTaskClick = (taskId) => {
    setActiveTaskId(taskId);
  };

  // Get currently active task from state
  const activeTask = tasks.find((task) => task.id === activeTaskId) || null; 

  // Key: Add callback function for updating comments
  const updateTaskComments = (taskId, newComments) => {
    setTasks(prevTasks => 
      prevTasks.map(task => 
        task.id === taskId 
          ? { ...task, comments: newComments }  // Update comments for the corresponding task
          : task 
      )
    );
  };
  
  return (
    <div className="flex space-x-2">
      <div 
        className="
        w-[25%] max-h-screen  // Fixed: Use max-h-screen instead of max-h-100
        bg-white
        space-y-2 p-1 rounded
        overflow-y-auto  // Add scrolling
        thin-scrollbar  // Use previously defined thin scrollbar style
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
      <div className={`w-[25%] p-2 rounded ${activeTask === null ? "bg-blue-100" : "bg-blue-300"}`}>
        <TaskDetail task={activeTask} />
      </div>
      <div className={`w-[50%] p-2 rounded ${activeTask === null ? "bg-blue-100" : "bg-blue-300"}`}>
        {/* Key: Pass the comment update callback function */}
        <TaskComment 
          task={activeTask} 
          onUpdateComments={updateTaskComments} 
        />
      </div>
    </div>
  );
};

export default MyTaskPage;
    