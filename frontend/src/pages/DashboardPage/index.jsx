import {useEffect, useRef, useState} from 'react';
import { FiPlus, FiMoreHorizontal, FiEdit2, FiTrash2, FiX, FiClock, FiSave, FiCalendar } from 'react-icons/fi';

const DashboardPage = () => {
    const teamMembers = ['Tech', 'Kang', 'Noah', 'Tianlong', 'Zuoyi'];
    const [columns, setColumns] = useState([
        {
            id: 'backlog',
            title: 'Backlog',
            tasks: [
                {
                    id: 1,
                    title: 'Design new dashboard',
                    description: 'Create wireframes for admin dashboard',
                    assignees: ['Tech'],
                    priority: 'high',
                    deadline: '2025-10-10',
                    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString() // 2 days ago
                },
                {
                    id: 2,
                    title: 'Research competitors',
                    description: 'Analyze competitor features and pricing',
                    assignees: ['Kang', 'Tianlong'],
                    priority: 'medium',
                    deadline: new Date(),
                    createdAt: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString() // 5 hours ago
                }
            ]
        },
        {
            id: 'wip',
            title: 'WIP',
            tasks: [
                {
                    id: 3,
                    title: 'Develop auth system',
                    description: 'Implement OAuth and JWT tokens',
                    assignees: ['Zuoyi'],
                    priority: 'high',
                    deadline: '2025-10-9',
                    createdAt: new Date(Date.now() - 30 * 60 * 1000).toISOString() // 30 minutes ago
                }
            ]
        },
        {
            id: 'ready-for-acceptance',
            title: 'Ready For Acceptance',
            tasks: [
                {
                    id: 4,
                    title: 'Code review API',
                    description: 'Review the new REST API endpoints',
                    assignees: ['Noah'],
                    priority: 'medium',
                    deadline: '2024-02-08',
                    createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString() // 1 day ago
                }
            ]
        },
        {
            id: 'done',
            title: 'Done',
            tasks: [
                {
                    id: 5,
                    title: 'Setup CI/CD pipeline',
                    description: 'Configure GitHub Actions for deployment',
                    assignees: ['Tech'],
                    priority: 'low',
                    deadline: '2024-02-05',
                    createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString() // 1 week ago
                }
            ]
        }
    ]);

    const [newTask, setNewTask] = useState({
        title: '',
        description: '',
        assignees: [],
        deadline: '',
        priority: 'low',
    });
    const [activeColumn, setActiveColumn] = useState(null);
    const [draggedTask, setDraggedTask] = useState(null);
    const [editingTask, setEditingTask] = useState(null);
    const [editFormData, setEditFormData] = useState({
        title: '',
        description: '',
        assignees: [],
        priority: 'medium'
    });
    const [deadlineDisplay, setDeadlineDisplay] = useState("");

    // Time ago calculation function
    const getTimeAgo = (dateString) => {
        const date = new Date(dateString);
        const now = new Date();
        const diffInMs = now - date;
        const diffInSeconds = Math.floor(diffInMs / 1000);
        const diffInMinutes = Math.floor(diffInSeconds / 60);
        const diffInHours = Math.floor(diffInMinutes / 60);
        const diffInDays = Math.floor(diffInHours / 24);
        const diffInWeeks = Math.floor(diffInDays / 7);
        const diffInMonths = Math.floor(diffInDays / 30);

        if (diffInSeconds < 60) {
            return 'just now';
        } else if (diffInMinutes < 60) {
            return `${diffInMinutes}m ago`;
        } else if (diffInHours < 24) {
            return `${diffInHours}h ago`;
        } else if (diffInDays === 1) {
            return 'yesterday';
        } else if (diffInDays < 7) {
            return `${diffInDays}d ago`;
        } else if (diffInWeeks < 4) {
            return `${diffInWeeks}w ago`;
        } else if (diffInMonths < 12) {
            return `${diffInMonths}mo ago`;
        } else {
            return date.toLocaleDateString();
        }
    };

    // Format date for display
    const formatDate = (dateString) => {
        return new Date(dateString).toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric'
        });
    };

    // Check if deadline is overdue
    const isDeadlineOverdue = (deadline) => {
        if (!deadline) return false;
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const deadlineDate = new Date(deadline);
        return deadlineDate < today;
    };

    // Check if deadline is today
    const isDeadlineToday = (deadline) => {
        if (!deadline) return false;
        const today = new Date();
        const deadlineDate = new Date(deadline);
        return deadlineDate.toDateString() === today.toDateString();
    };

    // Check if deadline is tomorrow
    const isDeadlineTomorrow = (deadline) => {
        if (!deadline) return false;
        const tomorrow = new Date();
        tomorrow.setDate(tomorrow.getDate() + 1);
        const deadlineDate = new Date(deadline);
        return deadlineDate.toDateString() === tomorrow.toDateString();
    };

    // Get deadline display text
    const getDeadlineDisplay = (deadline) => {
        if (!deadline) return null;

        if (isDeadlineOverdue(deadline)) {
            return { text: 'Overdue', className: 'bg-red-100 text-red-800 border-red-200' };
        } else if (isDeadlineToday(deadline)) {
            return { text: 'Due today', className: 'bg-orange-100 text-orange-800 border-orange-200' };
        } else if (isDeadlineTomorrow(deadline)) {
            return { text: 'Due tomorrow', className: 'bg-yellow-100 text-yellow-800 border-yellow-200' };
        } else {
            return { text: `Due ${formatDate(deadline)}`, className: 'bg-gray-100 text-gray-800 border-gray-200' };
        }
    };

    // Toggle assignee selection for new task
    const toggleAssignee = (assignee) => {
        setNewTask(prev => ({
            ...prev,
            assignees: prev.assignees.includes(assignee)
                ? prev.assignees.filter(a => a !== assignee)
                : [...prev.assignees, assignee]
        }));
    };

    // Toggle assignee selection for edit form
    const toggleEditAssignee = (assignee) => {
        setEditFormData(prev => ({
            ...prev,
            assignees: prev.assignees.includes(assignee)
                ? prev.assignees.filter(a => a !== assignee)
                : [...prev.assignees, assignee]
        }));
    };

    // Add new task to a column
    const addTask = (columnId) => {
        if (!newTask.title.trim()) return;
        const task = {
            id: Date.now(),
            ...newTask,
            createdAt: new Date().toISOString()
        };

        setColumns(prev => prev.map(column =>
            column.id === columnId
                ? { ...column, tasks: [...column.tasks, task] }
                : column
        ));

        // Reset form
        setNewTask({
            title: '',
            description: '',
            assignees: [],
            deadline: '',
            priority: 'medium'
        });
        setActiveColumn(null);
    };

    // Start editing a task
    const startEditing = (task, columnId) => {
        setEditingTask({ ...task, columnId });
        setEditFormData({
            title: task.title,
            description: task.description,
            assignees: [...task.assignees],
            deadline: task.deadline,
            priority: task.priority
        });
    };

    // Save edited task
    const saveEdit = (updatedData) => {
        setColumns(prev => prev.map(column => {
            if (column.id === editingTask.columnId) {
                return {
                    ...column,
                    tasks: column.tasks.map(task =>
                        task.id === editingTask.id
                            ? {
                                ...task,
                                title: updatedData.title,
                                description: updatedData.description,
                                assignees: updatedData.assignees,
                                deadline: updatedData.deadline,
                                priority: updatedData.priority
                            }
                            : task
                    )
                };
            }
            return column;
        }));

        setEditingTask(null);
        setEditFormData({ title: '', description: '', assignees: [], priority: 'medium' });
    };

    // Cancel editing
    const cancelEdit = () => {
        setEditingTask(null);
        setEditFormData({ title: '', description: '', assignees: [], priority: 'medium' });
    };

    // Move task between columns
    const moveTask = (taskId, fromColumnId, toColumnId) => {
        if (fromColumnId === toColumnId) return;

        setColumns(prev => {
            const fromColumn = prev.find(col => col.id === fromColumnId);
            const toColumn = prev.find(col => col.id === toColumnId);
            const task = fromColumn.tasks.find(t => t.id === taskId);

            if (!task) return prev;

            return prev.map(column => {
                if (column.id === fromColumnId) {
                    return { ...column, tasks: column.tasks.filter(t => t.id !== taskId) };
                }
                if (column.id === toColumnId) {
                    return { ...column, tasks: [...column.tasks, task] };
                }
                return column;
            });
        });
    };

    // Delete task
    const deleteTask = (columnId, taskId) => {
        setColumns(prev => prev.map(column =>
            column.id === columnId
                ? { ...column, tasks: column.tasks.filter(task => task.id !== taskId) }
                : column
        ));
    };

    // Drag and drop handlers
    const handleDragStart = (e, task, columnId) => {
        setDraggedTask({ task, columnId });
        e.dataTransfer.effectAllowed = 'move';
    };

    const handleDragOver = (e, columnId) => {
        e.preventDefault();
        e.dataTransfer.dropEffect = 'move';
    };

    const handleDrop = (e, toColumnId) => {
        e.preventDefault();
        if (draggedTask) {
            moveTask(draggedTask.task.id, draggedTask.columnId, toColumnId);
            setDraggedTask(null);
        }
    };

    // Priority badge colors
    const getPriorityColor = (priority) => {
        switch (priority) {
            case 'high': return 'bg-red-100 text-red-800 border-red-200';
            case 'medium': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
            case 'low': return 'bg-green-100 text-green-800 border-green-200';
            default: return 'bg-gray-100 text-gray-800 border-gray-200';
        }
    };

    // Column background colors
    const getColumnColor = (columnId) => {
        switch (columnId) {
            case 'backlog': return 'bg-blue-100';
            case 'wip': return 'bg-green-100';
            case 'ready-for-acceptance': return 'bg-yellow-50';
            case 'done': return 'bg-purple-100';
            default: return 'bg-gray-100';
        }
    };

    // Assignee avatar colors
    const getAssigneeColor = (assignee) => {
        const colors = [
            'bg-blue-500', 'bg-green-500', 'bg-purple-500',
            'bg-pink-500', 'bg-indigo-500', 'bg-orange-500', 'bg-teal-500'
        ];
        const index = teamMembers.indexOf(assignee) % colors.length;
        return colors[index];
    };

    const EditTaskForm = ({ task, columnId, onSave, onCancel }) => {
        const [formData, setFormData] = useState({
            title: task.title,
            description: task.description,
            assignees: [...task.assignees],
            deadline: task.deadline,
            priority: task.priority
        });

        const handleSave = () => {
            if (!formData.title.trim()) return;
            onSave(formData);
        };

        const toggleAssignee = (assignee) => {
            setFormData(prev => ({
                ...prev,
                assignees: prev.assignees.includes(assignee)
                    ? prev.assignees.filter(a => a !== assignee)
                    : [...prev.assignees, assignee]
            }));
        };
        return (
            <div className="bg-white rounded-lg p-4 shadow-lg border border-blue-300 mb-3">
                <div className="space-y-3">
                    <div className="flex justify-between items-center mb-2">
                        <h3 className="font-medium text-blue-600">Editing Task</h3>
                        <button
                            onClick={onCancel}
                            className="text-gray-400 hover:text-gray-600"
                        >
                            <FiX size={16} />
                        </button>
                    </div>

                    {/* Task Title */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Task Title *
                        </label>
                        <input
                            type="text"
                            value={formData.title}
                            onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
                            className="w-full p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>

                    {/* Task Description */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Description
                        </label>
                        <textarea
                            value={formData.description}
                            onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                            rows="3"
                            className="w-full p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                        />
                    </div>

                    {/* Priority Selection */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Priority
                        </label>
                        <div className="flex space-x-2">
                            {['low', 'medium', 'high'].map(priority => (
                                <button
                                    key={priority}
                                    type="button"
                                    onClick={() => setFormData(prev => ({ ...prev, priority }))}
                                    className={`flex-1 py-2 px-3 rounded border text-sm font-medium capitalize ${
                                        formData.priority === priority
                                            ? getPriorityColor(priority) + ' border-current'
                                            : 'bg-gray-100 text-gray-700 border-gray-300 hover:bg-gray-200'
                                    }`}
                                >
                                    {priority}
                                </button>
                            ))}
                        </div>
                    </div>
                    {/* Deadline Selection */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Deadline
                        </label>
                        <div className="relative">
                            <FiCalendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={16} />
                            <input
                                type="date"
                                value={formData.deadline}
                                onChange={(e) => setFormData(prev => ({ ...prev, deadline: e.target.value }))}
                                className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                                min={new Date().toISOString().split('T')[0]}
                            />
                        </div>
                    </div>

                    {/* Assignee Selection */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Assignees ({formData.assignees.length} selected)
                        </label>
                        <div className="max-h-32 overflow-y-auto border border-gray-300 rounded p-2">
                            <div className="grid grid-cols-2 gap-2">
                                {teamMembers.map(member => (
                                    <button
                                        key={member}
                                        type="button"
                                        onClick={() => toggleAssignee(member)}
                                        className={`flex items-center space-x-2 p-2 rounded text-sm ${
                                            formData.assignees.includes(member)
                                                ? 'bg-blue-100 text-blue-700 border border-blue-300'
                                                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                        }`}
                                    >
                                        <div className={`w-4 h-4 rounded-full ${getAssigneeColor(member)}`}></div>
                                        <span>{member}</span>
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex space-x-2 pt-2">
                        <button
                            onClick={handleSave}
                            disabled={!formData.title.trim()}
                            className="flex-1 bg-blue-600 text-white py-2 px-3 rounded text-sm font-medium hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
                        >
                            <FiSave size={14} />
                            <span>Save Changes</span>
                        </button>
                        <button
                            onClick={onCancel}
                            className="flex-1 bg-gray-300 text-gray-700 py-2 px-3 rounded text-sm font-medium hover:bg-gray-400"
                        >
                            Cancel
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen p-6">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">Project Board</h1>
                    <p className="text-gray-600">Drag and drop tasks between columns</p>
                </div>

                {/* Kanban Board */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {columns.map(column => (
                        <div
                            key={column.id}
                            className={`rounded-lg p-4 min-h-[600px] ${getColumnColor(column.id)}`}
                            onDragOver={(e) => handleDragOver(e, column.id)}
                            onDrop={(e) => handleDrop(e, column.id)}
                        >
                            {/* Column Header */}
                            <div className="flex justify-between items-center mb-4">
                                <div className="flex items-center space-x-2">
                                    <h2 className="font-semibold text-gray-800 text-lg">{column.title}</h2>
                                    <span className="bg-white px-2 py-1 rounded-full text-sm font-medium text-gray-700">
                    {column.tasks.length}
                  </span>
                                </div>
                                <button
                                    onClick={() => setActiveColumn(activeColumn === column.id ? null : column.id)}
                                    className="text-gray-500 hover:text-gray-700 p-1"
                                >
                                    <FiPlus size={18} />
                                </button>
                            </div>

                            {/* Add Task Input */}
                            {activeColumn === column.id && (
                                <div className="mb-4 p-4 bg-white rounded-lg shadow-sm border">
                                    <div className="space-y-3">
                                        {/* Task Title */}
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                                Task Title *
                                            </label>
                                            <input
                                                type="text"
                                                value={newTask.title}
                                                onChange={(e) => setNewTask(prev => ({ ...prev, title: e.target.value }))}
                                                placeholder="Enter task title..."
                                                className="w-full p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                                            />
                                        </div>

                                        {/* Task Description */}
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                                Description
                                            </label>
                                            <textarea
                                                value={newTask.description}
                                                onChange={(e) => setNewTask(prev => ({ ...prev, description: e.target.value }))}
                                                placeholder="Enter task description..."
                                                rows="3"
                                                className="w-full p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                                            />
                                        </div>

                                        {/* Priority Selection */}
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                                Priority
                                            </label>
                                            <div className="flex space-x-2">
                                                {['low', 'medium', 'high'].map(priority => (
                                                    <button
                                                        key={priority}
                                                        type="button"
                                                        onClick={() => setNewTask(prev => ({ ...prev, priority }))}
                                                        className={`flex-1 py-2 px-3 rounded border text-sm font-medium capitalize ${
                                                            newTask.priority === priority
                                                                ? getPriorityColor(priority) + ' border-current'
                                                                : 'bg-gray-100 text-gray-700 border-gray-300 hover:bg-gray-200'
                                                        }`}
                                                    >
                                                        {priority}
                                                    </button>
                                                ))}
                                            </div>
                                        </div>

                                        {/* Deadline Selection */}
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                                Deadline
                                            </label>
                                            <div className="relative">
                                                <FiCalendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={16} />
                                                <input
                                                    type="date"
                                                    value={newTask.deadline}
                                                    onChange={(e) => setNewTask(prev => ({ ...prev, deadline: e.target.value }))}
                                                    className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                                                    min={new Date().toISOString().split('T')[0]}
                                                />
                                            </div>
                                        </div>

                                        {/* Assignee Selection */}
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                                Assignees ({newTask.assignees.length} selected)
                                            </label>
                                            <div className="max-h-32 overflow-y-auto border border-gray-300 rounded p-2">
                                                <div className="grid grid-cols-2 gap-2">
                                                    {teamMembers.map(member => (
                                                        <button
                                                            key={member}
                                                            type="button"
                                                            onClick={() => toggleAssignee(member)}
                                                            className={`flex items-center space-x-2 p-2 rounded text-sm ${
                                                                newTask.assignees.includes(member)
                                                                    ? 'bg-blue-100 text-blue-700 border border-blue-300'
                                                                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                                            }`}
                                                        >
                                                            <div className={`w-4 h-4 rounded-full ${getAssigneeColor(member)}`}></div>
                                                            <span>{member}</span>
                                                        </button>
                                                    ))}
                                                </div>
                                            </div>
                                        </div>

                                        {/* Action Buttons */}
                                        <div className="flex space-x-2 pt-2">
                                            <button
                                                onClick={() => addTask(column.id)}
                                                disabled={!newTask.title.trim()}
                                                className="flex-1 bg-blue-600 text-white py-2 px-3 rounded text-sm font-medium hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed"
                                            >
                                                Add Task
                                            </button>
                                            <button
                                                onClick={() => {
                                                    setActiveColumn(null);
                                                    setNewTask({ title: '', description: '', assignees: [], priority: 'medium' });
                                                }}
                                                className="p-2 text-gray-500 hover:text-gray-700"
                                            >
                                                <FiX size={16} />
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* Tasks */}
                            <div className="space-y-3">
                                {column.tasks.map(task => {
                                    const deadlineDisplay = getDeadlineDisplay(task.deadline);
                                    return (
                                        <div key={task.id}>
                                            {/* Edit Form */}
                                            {editingTask && editingTask.id === task.id && editingTask.columnId === column.id ? (
                                                <EditTaskForm
                                                    task={task}
                                                    columnId={column.id}
                                                    onSave={saveEdit}
                                                    onCancel={cancelEdit}
                                                />
                                            ) : (
                                                <div
                                                    draggable
                                                    onDragStart={(e) => handleDragStart(e, task, column.id)}
                                                    className="bg-white rounded-lg p-4 shadow-sm border border-gray-200 hover:shadow-md transition-shadow cursor-move"
                                                >
                                                    {/* Task Header */}
                                                    <div className="flex justify-between items-start mb-2">
                                                        <h3 className="font-medium text-gray-900">{task.title}</h3>
                                                        <div className="relative group">
                                                            <button className="text-gray-400 hover:text-gray-600 p-1">
                                                                <FiMoreHorizontal size={16} />
                                                            </button>
                                                            <div className="absolute right-0 top-6 bg-white rounded-lg shadow-lg border border-gray-200 p-2 min-w-[120px] hidden group-hover:block z-10">
                                                                <button
                                                                    onClick={() => startEditing(task, column.id)}
                                                                    className="flex items-center space-x-2 w-full p-2 text-sm text-gray-700 hover:bg-gray-50 rounded"
                                                                >
                                                                    <FiEdit2 size={14} />
                                                                    <span>Edit</span>
                                                                </button>
                                                                <button
                                                                    onClick={() => deleteTask(column.id, task.id)}
                                                                    className="flex items-center space-x-2 w-full p-2 text-sm text-red-600 hover:bg-red-50 rounded"
                                                                >
                                                                    <FiTrash2 size={14} />
                                                                    <span>Delete</span>
                                                                </button>
                                                            </div>
                                                        </div>
                                                    </div>

                                                    {/* Task Description */}
                                                    {task.description && (
                                                        <p className="text-sm text-gray-600 mb-3">{task.description}</p>
                                                    )}

                                                    {/* Task Meta */}
                                                    <div className="flex justify-between items-center mb-2">
                                                        <div className="flex items-center space-x-2">
                                                            <span className={`text-xs px-2 py-1 rounded-full border ${getPriorityColor(task.priority)}`}>
                                                                {task.priority}
                                                            </span>
                                                            {deadlineDisplay && (
                                                                <span className={`text-xs px-2 py-1 rounded-full border ${deadlineDisplay.className}`}>
                                                                  {deadlineDisplay.text}
                                                                </span>
                                                            )}
                                                        </div>
                                                        <div className="flex -space-x-2">
                                                            {task.assignees.slice(0, 3).map((assignee, index) => (
                                                                <div
                                                                    key={assignee}
                                                                    className={`w-6 h-6 rounded-full text-white text-xs flex items-center justify-center border-2 border-white ${getAssigneeColor(assignee)}`}
                                                                    title={assignee}
                                                                >
                                                                    {assignee.charAt(0)}
                                                                </div>
                                                            ))}
                                                            {task.assignees.length > 3 && (
                                                                <div className="w-6 h-6 rounded-full bg-gray-400 text-white text-xs flex items-center justify-center border-2 border-white">
                                                                    +{task.assignees.length - 3}
                                                                </div>
                                                            )}
                                                        </div>
                                                    </div>

                                                    {/* Created Date */}
                                                    <div className="flex items-center text-xs text-gray-500">
                                                        <FiClock size={12} className="mr-1" />
                                                        <span>{getTimeAgo(task.createdAt)}</span>
                                                    </div>
                                                </div>
                                            )}
                                        </div>
                                    )}
                                )}

                                {/* Empty State */}
                                {column.tasks.length === 0 && (
                                    <div className="text-center py-8 text-gray-500">
                                        <p>No tasks yet</p>
                                        <button
                                            onClick={() => setActiveColumn(column.id)}
                                            className="mt-2 text-blue-600 hover:text-blue-700 text-sm font-medium"
                                        >
                                            Add a task
                                        </button>
                                    </div>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default DashboardPage;