import {useEffect, useState} from 'react';
import { FiPlus, FiMoreHorizontal, FiEdit2, FiTrash2, FiX, FiClock, FiSave, FiCalendar, FiFolder } from 'react-icons/fi';
import {getUserInfoLS} from "@/utils/index.jsx";
import { getClubMembers } from "@/apis/club.jsx";
import {addTaskAPI, deleteTaskAPI, getClubTasks, updateTaskAPI} from "@/apis/task.jsx";
import {addNotificationAPI} from "@/apis/notification.jsx";
import {getClubProjectsAPI} from "@/apis/project.jsx"; // Assuming these API functions exist

const DashboardPage = () => {
    const user = getUserInfoLS() || {};
    const [teamMembers, setTeamMembers] = useState([]);
    const [tasks, setTasks] = useState([]);
    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(true);

    // Fetch team members and tasks
        const fetchData = async () => {
            try {
                const [membersResponse, tasksResponse, projectsResponse] = await Promise.all([
                    getClubMembers(user.club_id),
                    getClubTasks(user.club_id),
                    getClubProjectsAPI(user.club_id)
                ]);
                setTeamMembers(membersResponse.data || []);
                setTasks(tasksResponse.data || []);
                setProjects(projectsResponse.data || []);
            } catch (e) {
                console.error(`Error fetching data: ${e}`);
            } finally {
                setLoading(false);
            }
        };

    useEffect(() => {
        const intervalId = setInterval(() => {
            fetchData();
        }, 5000);

        // Cleanup function - runs when component unmounts
        return () => {
            clearInterval(intervalId);
        };
    }, []);

    // Organize tasks into columns based on task_status
    const columns = [
        {
            id: 'B',
            title: 'Backlog',
            tasks: tasks.filter(task => task.task_status === 'B')
        },
        {
            id: 'W',
            title: 'WIP',
            tasks: tasks.filter(task => task.task_status === 'W')
        },
        {
            id: 'R',
            title: 'Ready For Acceptance',
            tasks: tasks.filter(task => task.task_status === 'R')
        },
        {
            id: 'D',
            title: 'Done',
            tasks: tasks.filter(task => task.task_status === 'D')
        }
    ];

    const [newTask, setNewTask] = useState({
        task_name: '',
        task_desc: '',
        assigned_to: [],
        task_deadline: '',
        task_priority: '',
        proj_id: '' // Default to empty, user must select
    });
    const [activeColumn, setActiveColumn] = useState(null);
    const [draggedTask, setDraggedTask] = useState(null);
    const [editingTask, setEditingTask] = useState(null);
    const [editFormData, setEditFormData] = useState({
        task_name: '',
        task_desc: '',
        assigned_to: [],
        task_deadline: '',
        task_priority: '',
        proj_id: '',
    });

    // Get project name by ID
    const getProjectName = (proj_id) => {
        const project = projects.find(proj => proj.proj_id === proj_id);
        return project ? project.proj_name : 'Unknown Project';
    };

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
    const toggleAssignee = (acc_id) => {
        setNewTask(prev => ({
            ...prev,
            assigned_to: prev.assigned_to.includes(acc_id)
                ? prev.assigned_to.filter(id => id !== acc_id)
                : [...prev.assigned_to, acc_id]
        }));
    };

    // Add new task to a column
    const addTask = async (columnId) => {
        if (!newTask.task_name.trim()) return;

        try {
            const taskData = {
                ...newTask,
                task_status: columnId,
            };
            newTask.assigned_to.map( async (assignee_id) => {
                const notificationData = {
                    acc_id: assignee_id,
                    notif_title: `You have been assigned a new task "${newTask.task_name}"`,
                    notif_desc: `Task description:\n${newTask.task_desc}`,
                    checked: 0,
                }
                console.log(notificationData);
                await addNotificationAPI(notificationData);

            })
            const response = await addTaskAPI(taskData);
            await fetchData(); // Refresh data

            // Reset form
            setNewTask({
                task_name: '',
                task_desc: '',
                assigned_to: [],
                task_deadline: '',
                task_priority: '',
                proj_id: '',
            });
            setActiveColumn(null);
        } catch (error) {
            console.error('Error creating task:', error);
        }
    };

    // Start editing a task
    const startEditing = (task) => {
        setEditingTask(task);
        setEditFormData({
            task_name: task.task_name,
            task_desc: task.task_desc,
            assigned_to: [...task.assigned_to],
            task_deadline: task.task_deadline ? task.task_deadline.split('T')[0] : '',
            task_priority: task.task_priority,
            proj_id: task.proj_id,
        });
    };

    // Save edited task
    const saveEdit = async (updatedData, task) => {
        try {
            const taskData = {
                ...updatedData,
                task_id: editingTask.task_id,
                task_status: editingTask.task_status,
            };
            const newAssignees = updatedData.assigned_to.filter(x => !task.assigned_to.includes(x));
            newAssignees.map( async (assignee_id) => {
                const notificationData = {
                    acc_id: assignee_id,
                    notif_title: `You have been assigned a new task "${updatedData.task_name}"`,
                    notif_desc: `Task description:\n${updatedData.task_desc}`,
                    checked: 0,
                }
                await addNotificationAPI(notificationData);
            })

            const removedAssignees = task.assigned_to.filter(x => !updatedData.assigned_to.includes(x));
            removedAssignees.map( async (assignee_id) => {
                const notificationData = {
                    acc_id: assignee_id,
                    notif_title: `You have been removed from task "${updatedData.task_name}"`,
                    notif_desc: `Task description:\n${updatedData.task_desc}\nOld Task name ${task.task_name}`,
                    checked: 0,
                }
                await addNotificationAPI(notificationData);
            })

            await updateTaskAPI(taskData, taskData.task_id);
            await fetchData(); // Refresh data
            setEditingTask(null);
        } catch (error) {
            console.error('Error updating task:', error);
        }
    };

    // Cancel editing
    const cancelEdit = () => {
        setEditingTask(null);
    };

    // Move task between columns
    const moveTask = async (taskId, fromColumnId, toColumnId) => {
        if (fromColumnId === toColumnId) return;

        try {
            const taskToUpdate = tasks.find(task => task.task_id === taskId);
            if (!taskToUpdate) return;

            const updatedTask = {
                task_status: toColumnId
            };
            console.log(updatedTask)
            await updateTaskAPI(updatedTask, taskId);
            await fetchData(); // Refresh data
        } catch (error) {
            console.error('Error moving task:', error);
        }
    };

    // Delete task
    const deleteTaskHandler = async (taskId) => {
        try {
            await deleteTaskAPI(taskId);
            await fetchData(); // Refresh data
        } catch (error) {
            console.error('Error deleting task:', error);
        }
    };

    // Drag and drop handlers
    const handleDragStart = (e, task, columnId) => {
        setDraggedTask({ task, columnId });
        e.dataTransfer.effectAllowed = 'move';
    };

    const handleDragOver = (e) => {
        e.preventDefault();
        e.dataTransfer.dropEffect = 'move';
    };

    const handleDrop = (e, toColumnId) => {
        e.preventDefault();
        if (draggedTask) {
            moveTask(draggedTask.task.task_id, draggedTask.columnId, toColumnId);
            setDraggedTask(null);
        }
    };

    // Priority badge colors and mapping
    const getPriorityColor = (priority) => {
        switch (priority) {
            case 'H': return 'bg-red-100 text-red-800 border-red-200';
            case 'M': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
            case 'L': return 'bg-green-100 text-green-800 border-green-200';
            default: return 'bg-gray-100 text-gray-800 border-gray-200';
        }
    };

    const getPriorityText = (priority) => {
        switch (priority) {
            case 'H': return 'high';
            case 'M': return 'medium';
            case 'L': return 'low';
            default: return 'medium';
        }
    };

    // Column background colors
    const getColumnColor = (columnId) => {
        switch (columnId) {
            case 'B': return 'bg-blue-100';
            case 'W': return 'bg-green-100';
            case 'R': return 'bg-yellow-50';
            case 'D': return 'bg-purple-100';
            default: return 'bg-gray-100';
        }
    };

    // Get member name by ID
    const getMemberById = (acc_id) => {
        return teamMembers.find(member => member.acc_id === acc_id);
    };

    // Get member display name
    const getMemberDisplayName = (acc_id) => {
        const member = getMemberById(acc_id);
        return member ? `${member.acc_fname} ${member.acc_lname}` : 'Unknown';
    };

    // Assignee avatar colors
    const getAssigneeColor = (acc_id) => {
        const colors = [
            'bg-blue-500', 'bg-green-500', 'bg-purple-500',
            'bg-pink-500', 'bg-indigo-500', 'bg-orange-500', 'bg-teal-500'
        ];
        const index = acc_id % colors.length;
        return colors[index];
    };

    const EditTaskForm = ({ task, onSave, onCancel }) => {
        const [formData, setFormData] = useState(editFormData);

        const handleSave = () => {
            if (!formData.task_name.trim()) return;
            onSave(formData, task);
        };

        const toggleAssignee = (acc_id) => {
            setFormData(prev => ({
                ...prev,
                assigned_to: prev.assigned_to.includes(acc_id)
                    ? prev.assigned_to.filter(id => id !== acc_id)
                    : [...prev.assigned_to, acc_id]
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
                            value={formData.task_name}
                            onChange={(e) => setFormData(prev => ({ ...prev, task_name: e.target.value }))}
                            className="w-full p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>

                    {/* Task Description */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Description
                        </label>
                        <textarea
                            value={formData.task_desc}
                            onChange={(e) => setFormData(prev => ({ ...prev, task_desc: e.target.value }))}
                            rows="3"
                            className="w-full p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                        />
                    </div>

                    {/* Project Selection */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Project *
                        </label>
                        <div className="relative">
                            <FiFolder className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={16} />
                            <select
                                value={formData.proj_id}
                                onChange={(e) => setFormData(prev => ({ ...prev, proj_id: e.target.value }))}
                                className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 appearance-none bg-white"
                                required
                            >
                                <option value="">Select a project</option>
                                {projects.map(project => (
                                    <option key={project.proj_id} value={project.proj_id}>
                                        {project.proj_name}
                                    </option>
                                ))}
                            </select>
                        </div>
                    </div>

                    {/* Priority Selection */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Priority
                        </label>
                        <div className="flex space-x-2">
                            {['L', 'M', 'H'].map(priority => (
                                <button
                                    key={priority}
                                    type="button"
                                    onClick={() => setFormData(prev => ({ ...prev, task_priority: priority }))}
                                    className={`flex-1 py-2 px-3 rounded border text-sm font-medium ${
                                        formData.task_priority === priority
                                            ? getPriorityColor(priority) + ' border-current'
                                            : 'bg-gray-100 text-gray-700 border-gray-300 hover:bg-gray-200'
                                    }`}
                                >
                                    {getPriorityText(priority)}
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
                                value={formData.task_deadline}
                                onChange={(e) => setFormData(prev => ({ ...prev, task_deadline: e.target.value }))}
                                className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                                min={new Date().toISOString().split('T')[0]}
                            />
                        </div>
                    </div>

                    {/* Assignee Selection */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Assignees ({formData.assigned_to.length} selected)
                        </label>
                        <div className="max-h-32 overflow-y-auto border border-gray-300 rounded p-2">
                            <div className="grid grid-cols-2 gap-2">
                                {teamMembers.map(member => (
                                    <button
                                        key={member.acc_id}
                                        type="button"
                                        onClick={() => toggleAssignee(member.acc_id)}
                                        className={`flex items-center space-x-2 p-2 rounded text-sm ${
                                            formData.assigned_to.includes(member.acc_id)
                                                ? 'bg-blue-100 text-blue-700 border border-blue-300'
                                                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                        }`}
                                    >
                                        <div className={`w-4 h-4 rounded-full ${getAssigneeColor(member.acc_id)}`}></div>
                                        <span>{`${member.acc_fname} ${member.acc_lname}`}</span>
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex space-x-2 pt-2">
                        <button
                            onClick={handleSave}
                            disabled={!formData.task_name.trim()}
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
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-lg">Loading...</div>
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
                            onDragOver={handleDragOver}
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
                                                value={newTask.task_name}
                                                onChange={(e) => setNewTask(prev => ({ ...prev, task_name: e.target.value }))}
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
                                                value={newTask.task_desc}
                                                onChange={(e) => setNewTask(prev => ({ ...prev, task_desc: e.target.value }))}
                                                placeholder="Enter task description..."
                                                rows="3"
                                                className="w-full p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                                            />
                                        </div>

                                        {/* Project Selection */}
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                                Project *
                                            </label>
                                            <div className="relative">
                                                <FiFolder className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={16} />
                                                <select
                                                    value={newTask.proj_id}
                                                    onChange={(e) => setNewTask(prev => ({ ...prev, proj_id: e.target.value }))}
                                                    className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 appearance-none bg-white"
                                                    required
                                                >
                                                    <option value="">Select a project</option>
                                                    {projects.map(project => (
                                                        <option key={project.proj_id} value={project.proj_id}>
                                                            {project.proj_name}
                                                        </option>
                                                    ))}
                                                </select>
                                            </div>
                                        </div>

                                        {/* Priority Selection */}
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                                Priority
                                            </label>
                                            <div className="flex space-x-2">
                                                {['L', 'M', 'H'].map(priority => (
                                                    <button
                                                        key={priority}
                                                        type="button"
                                                        onClick={() => setNewTask(prev => ({ ...prev, task_priority: priority }))}
                                                        className={`flex-1 py-2 px-3 rounded border text-sm font-medium ${
                                                            newTask.task_priority === priority
                                                                ? getPriorityColor(priority) + ' border-current'
                                                                : 'bg-gray-100 text-gray-700 border-gray-300 hover:bg-gray-200'
                                                        }`}
                                                    >
                                                        {getPriorityText(priority)}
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
                                                    value={newTask.task_deadline}
                                                    onChange={(e) => setNewTask(prev => ({ ...prev, task_deadline: e.target.value }))}
                                                    className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                                                    min={new Date().toISOString().split('T')[0]}
                                                />
                                            </div>
                                        </div>

                                        {/* Assignee Selection */}
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                                Assignees ({newTask.assigned_to.length} selected)
                                            </label>
                                            <div className="max-h-32 overflow-y-auto border border-gray-300 rounded p-2">
                                                <div className="grid grid-cols-2 gap-2">
                                                    {teamMembers.map(member => (
                                                        <button
                                                            key={member.acc_id}
                                                            type="button"
                                                            onClick={() => toggleAssignee(member.acc_id)}
                                                            className={`flex items-center space-x-2 p-2 rounded text-sm ${
                                                                newTask.assigned_to.includes(member.acc_id)
                                                                    ? 'bg-blue-100 text-blue-700 border border-blue-300'
                                                                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                                            }`}
                                                        >
                                                            <div className={`w-4 h-4 rounded-full ${getAssigneeColor(member.acc_id)}`}></div>
                                                            <span>{`${member.acc_fname} ${member.acc_lname}`}</span>
                                                        </button>
                                                    ))}
                                                </div>
                                            </div>
                                        </div>

                                        {/* Action Buttons */}
                                        <div className="flex space-x-2 pt-2">
                                            <button
                                                onClick={() => addTask(column.id)}
                                                disabled={!newTask.task_name.trim()}
                                                className="flex-1 bg-blue-600 text-white py-2 px-3 rounded text-sm font-medium hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed"
                                            >
                                                Add Task
                                            </button>
                                            <button
                                                onClick={() => {
                                                    setActiveColumn(null);
                                                    setNewTask({
                                                        task_name: '',
                                                        task_desc: '',
                                                        assigned_to: [],
                                                        task_priority: 'M',
                                                        proj_id: ''
                                                    });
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
                                    const deadlineDisplay = getDeadlineDisplay(task.task_deadline);
                                    return (
                                        <div key={task.task_id}>
                                            {/* Edit Form */}
                                            {editingTask && editingTask.task_id === task.task_id ? (
                                                <EditTaskForm
                                                    task={task}
                                                    onSave={saveEdit}
                                                    onCancel={cancelEdit}
                                                />
                                            ) : (
                                                <div
                                                    draggable
                                                    onDragStart={(e) => handleDragStart(e, task, column.id)}
                                                    className="bg-white rounded-lg p-4 shadow-sm border border-gray-200 hover:shadow-md transition-shadow cursor-move"
                                                >
                                                    <div className="flex justify-between items-start mb-2">
                                                        <div>
                                                            <h3 className="font-medium text-gray-900">{task.task_name}</h3>
                                                            <div className="flex items-center text-xs text-gray-500 mt-1">
                                                                <FiFolder size={12} className="mr-1" />
                                                                <span>{getProjectName(task.proj_id)}</span>
                                                            </div>
                                                        </div>
                                                        <div className="relative group">
                                                            <button className="text-gray-400 hover:text-gray-600 p-1">
                                                                <FiMoreHorizontal size={16} />
                                                            </button>
                                                            <div className="absolute right-0 top-6 bg-white rounded-lg shadow-lg border border-gray-200 p-2 min-w-[120px] hidden group-hover:block z-10">
                                                                <button
                                                                    onClick={() => startEditing(task)}
                                                                    className="flex items-center space-x-2 w-full p-2 text-sm text-gray-700 hover:bg-gray-50 rounded"
                                                                >
                                                                    <FiEdit2 size={14} />
                                                                    <span>Edit</span>
                                                                </button>
                                                                <button
                                                                    onClick={() => deleteTaskHandler(task.task_id)}
                                                                    className="flex items-center space-x-2 w-full p-2 text-sm text-red-600 hover:bg-red-50 rounded"
                                                                >
                                                                    <FiTrash2 size={14} />
                                                                    <span>Delete</span>
                                                                </button>
                                                            </div>
                                                        </div>
                                                    </div>

                                                    {/* Task Description */}
                                                    {task.task_desc && (
                                                        <p className="text-sm text-gray-600 mb-3">{task.task_desc}</p>
                                                    )}

                                                    {/* Task Meta */}
                                                    <div className="flex justify-between items-center mb-2">
                                                        <div className="flex items-center space-x-2">
                                                            <span className={`text-xs px-2 py-1 rounded-full border ${getPriorityColor(task.task_priority)}`}>
                                                                {getPriorityText(task.task_priority)}
                                                            </span>
                                                            {deadlineDisplay && (
                                                                <span className={`text-xs px-2 py-1 rounded-full border ${deadlineDisplay.className}`}>
                                                                    {deadlineDisplay.text}
                                                                </span>
                                                            )}
                                                        </div>
                                                        <div className="flex -space-x-2">
                                                            {task.assigned_to.slice(0, 3).map((acc_id, index) => (
                                                                <div
                                                                    key={acc_id}
                                                                    className={`w-6 h-6 rounded-full text-white text-xs flex items-center justify-center border-2 border-white ${getAssigneeColor(acc_id)}`}
                                                                    title={getMemberDisplayName(acc_id)}
                                                                >
                                                                    {getMemberDisplayName(acc_id).charAt(0)}
                                                                </div>
                                                            ))}
                                                            {task.assigned_to.length > 3 && (
                                                                <div className="w-6 h-6 rounded-full bg-gray-400 text-white text-xs flex items-center justify-center border-2 border-white">
                                                                    +{task.assigned_to.length - 3}
                                                                </div>
                                                            )}
                                                        </div>
                                                    </div>

                                                    {/* Created Date */}
                                                    <div className="flex items-center text-xs text-gray-500">
                                                        <FiClock size={12} className="mr-1" />
                                                        <span>{getTimeAgo(task.task_created)}</span>
                                                    </div>
                                                </div>
                                            )}
                                        </div>
                                    );
                                })}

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