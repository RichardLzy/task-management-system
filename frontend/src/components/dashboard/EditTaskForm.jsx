import React, {useState} from 'react'

const EditTaskForm = ({ task, columnId }) => {
    const [editingTask, setEditingTask] = useState(null);
    const [editFormData, setEditFormData] = useState({
        title: '',
        description: '',
        assignees: [],
        priority: 'medium'
    });

    // Start editing a task
    const startEditing = (task, columnId) => {
        setEditingTask({ ...task, columnId });
        setEditFormData({
            title: task.title,
            description: task.description,
            assignees: [...task.assignees],
            priority: task.priority
        });
    };

    // Save edited task
    const saveEdit = () => {
        if (!editFormData.title.trim()) return;

        setColumns(prev => prev.map(column => {
            if (column.id === editingTask.columnId) {
                return {
                    ...column,
                    tasks: column.tasks.map(task =>
                        task.id === editingTask.id
                            ? {
                                ...task,
                                title: editFormData.title,
                                description: editFormData.description,
                                assignees: editFormData.assignees,
                                priority: editFormData.priority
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
    return (
        <div className="bg-white rounded-lg p-4 shadow-lg border border-blue-300 mb-3">
            <div className="space-y-3">
                <div className="flex justify-between items-center mb-2">
                    <h3 className="font-medium text-blue-600">Editing Task</h3>
                    <button
                        onClick={cancelEdit}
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
                        value={editFormData.title}
                        onChange={(e) => setEditFormData(prev => ({ ...prev, title: e.target.value }))}
                        className="w-full p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                        autoFocus
                    />
                </div>

                {/* Task Description */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        Description
                    </label>
                    <textarea
                        value={editFormData.description}
                        onChange={(e) => setEditFormData(prev => ({ ...prev, description: e.target.value }))}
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
                                onClick={() => setEditFormData(prev => ({ ...prev, priority }))}
                                className={`flex-1 py-2 px-3 rounded border text-sm font-medium capitalize ${
                                    editFormData.priority === priority
                                        ? getPriorityColor(priority) + ' border-current'
                                        : 'bg-gray-100 text-gray-700 border-gray-300 hover:bg-gray-200'
                                }`}
                            >
                                {priority}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Assignee Selection */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        Assignees ({editFormData.assignees.length} selected)
                    </label>
                    <div className="max-h-32 overflow-y-auto border border-gray-300 rounded p-2">
                        <div className="grid grid-cols-2 gap-2">
                            {teamMembers.map(member => (
                                <button
                                    key={member}
                                    type="button"
                                    onClick={() => toggleEditAssignee(member)}
                                    className={`flex items-center space-x-2 p-2 rounded text-sm ${
                                        editFormData.assignees.includes(member)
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
                        onClick={saveEdit}
                        disabled={!editFormData.title.trim()}
                        className="flex-1 bg-blue-600 text-white py-2 px-3 rounded text-sm font-medium hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
                    >
                        <FiSave size={14} />
                        <span>Save Changes</span>
                    </button>
                    <button
                        onClick={cancelEdit}
                        className="flex-1 bg-gray-300 text-gray-700 py-2 px-3 rounded text-sm font-medium hover:bg-gray-400"
                    >
                        Cancel
                    </button>
                </div>
            </div>
        </div>
    );
}
export default EditTaskForm
