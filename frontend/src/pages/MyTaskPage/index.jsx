// const MyTaskPage = () => {
//   return <div>This is my task page</div>
// }

// export default MyTaskPage

import React, { useState } from 'react';

// 模拟任务数据（包含卡片、评论、详情信息）
const tasksData = [
  {
    id: 1,
    title: 'CRM system design',
    activity: 'xx/xx/xxxx',
    comments: [
      {
        id: 1,
        author: 'xxx',
        date: 'xx/xx/xxxx',
        content: 'Added template tags to count hours spent on closed tasks.',
      },
    ],
    details: {
      priority: 'Low',
      status: 'xxx',
      dateAdded: 'xx/xx/xxxx',
      deadline: 'xx/xx/xxxx',
      participants: 'xxx, xxx',
    },
  },
  {
    id: 2,
    title: 'Notifications',
    activity: 'xx/xx/xxxx',
    comments: [
      {
        id: 1,
        author: 'xxx',
        date: 'xx/xx/xxxx',
        content: 'Added notification logic for task updates.',
      },
    ],
    details: {
      priority: 'Medium',
      status: 'xxx',
      dateAdded: 'xx/xx/xxxx',
      deadline: 'xx/xx/xxxx',
      participants: 'xxx, xxx',
    },
  },
  {
    id: 3,
    title: 'Energy.kg',
    activity: 'xx/xx/xxxx',
    comments: [
      {
        id: 1,
        author: 'xxx',
        date: 'xx/xx/xxxx',
        content: 'Optimized energy calculation algorithm.',
      },
    ],
    details: {
      priority: 'High',
      status: 'xxx',
      dateAdded: 'xx/xx/xxxx',
      deadline: 'xx/xx/xxxx',
      participants: 'xxx, xxx',
    },
  },
];

// 左侧：任务卡片组件
const TaskCard = ({ task, onCardClick }) => {
  return (
    <div
      className="task-card"
      onClick={() => onCardClick(task.id)}
      style={{
        backgroundColor: '#e9ecef',
        padding: '16px',
        marginBottom: '8px',
        cursor: 'pointer',
        borderRadius: '4px',
      }}
    >
      <h3>{task.title}</h3>
      <p>Activity: {task.activity}</p>
    </div>
  );
};

// 中间：评论区组件
const CommentSection = ({ task }) => {
  if (!task) return <div>Select a task to view comments</div>;
  return (
    <div style={{ margin: '16px' }}>
      <h3>Comments</h3>
      {task.comments.map((comment) => (
        <div key={comment.id} style={{ marginBottom: '8px' }}>
          <p><strong>{comment.author}</strong> - {comment.date}</p>
          <p>{comment.content}</p>
        </div>
      ))}
      <textarea
        placeholder="comment..."
        style={{ width: '100%', height: '80px', marginBottom: '8px' }}
      />
      <button
        style={{ backgroundColor: '#0d6efd', color: 'white', padding: '8px 16px', borderRadius: '4px' }}
      >
        Publish
      </button>
    </div>
  );
};

// 右侧：详情区组件
const TaskDetail = ({ task }) => {
  if (!task) return <div>Select a task to view details</div>;
  const { priority, status, dateAdded, deadline, participants } = task.details;
  return (
    <div style={{ margin: '16px' }}>
      <h3>Details</h3>
      <p>Priority: {priority}</p>
      <p>Status: {status}</p>
      <p>Date added: {dateAdded}</p>
      <p>Deadline: {deadline}</p>
      <p>Participants: {participants}</p>
      <button
        style={{
          backgroundColor: '#28a745',
          color: 'white',
          padding: '8px 16px',
          borderRadius: '4px',
          marginRight: '8px',
          marginTop: '8px',
        }}
      >
        Become a participant
      </button>
      <button
        style={{
          backgroundColor: '#dc3545',
          color: 'white',
          padding: '8px 16px',
          borderRadius: '4px',
          marginTop: '8px',
        }}
      >
        Close task
      </button>
    </div>
  );
};

// 页面容器组件
const MyTaskPage = () => {
  const [activeTaskId, setActiveTaskId] = useState(null); // 标记当前激活的任务 ID
  const activeTask = tasksData.find((task) => task.id === activeTaskId) || null; // 当前激活的任务数据

  // 点击卡片时，设置“当前激活任务 ID”
  const handleCardClick = (taskId) => {
    setActiveTaskId(taskId);
  };

  return (
    <div style={{ display: 'flex', height: '100vh' }}>
      {/* 左侧：任务卡片列表 */}
      <div style={{ width: '25%', backgroundColor: '#f8f9fa', padding: '16px' }}>
        <h2>Actions</h2>
        {tasksData.map((task) => (
          <TaskCard key={task.id} task={task} onCardClick={handleCardClick} />
        ))}
      </div>
      {/* 中间：评论区 */}
      <div style={{ width: '40%', backgroundColor: '#ffffff', padding: '16px' }}>
        <CommentSection task={activeTask} />
      </div>
      {/* 右侧：详情区 */}
      <div style={{ width: '35%', backgroundColor: '#f8f9fa', padding: '16px' }}>
        <TaskDetail task={activeTask} />
      </div>
    </div>
  );
};

export default MyTaskPage;