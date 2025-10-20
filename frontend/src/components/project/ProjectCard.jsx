import React, {useEffect, useState} from 'react'
import {FiChevronRight, FiEdit, FiEdit2, FiMoreHorizontal, FiLogOut, FiUsers, FiTrash2} from "react-icons/fi";
import {useNavigate} from "react-router-dom";
import {getClub} from "@/apis/club.jsx";
import {toggleProjectStatusAPI} from "@/apis/project.jsx";

const ProjectCard = ({ project, onStatusChange, type }) => {
    const navigate = useNavigate();
    const isMyProject = type === 'myProjects';

    const [clubName, setClubName] = useState('');
    const fetchClub = async () => {
        try {
            const response = await getClub(project.club_id);
            setClubName(response.data.club_name || '');
        } catch (e) {
            console.error(`Error fetching club: ${e}`);
        }
    }

    useEffect(() => {
        fetchClub();
    });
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
    const deadlineDisplay = getDeadlineDisplay(project.proj_deadline);
    return (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 mb-4 hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start mb-3">
                <span className={`text-sm font-medium ${deadlineDisplay.className}`}>{deadlineDisplay.text}</span>
                {isMyProject && (
                    <div className="relative group">
                        <button className="text-gray-400 hover:text-gray-600 p-1">
                            <FiMoreHorizontal size={16} />
                        </button>
                        <div className="absolute right-0 top-6 bg-white rounded-lg shadow-lg border border-gray-200 p-2 min-w-[120px] hidden group-hover:block z-10">
                            <button
                                onClick={() => console.log("Leave Project")}
                                className="flex items-center space-x-2 w-full p-2 text-sm text-red-600 hover:bg-red-50 rounded"
                            >
                                <FiLogOut size={14} />
                                <span>Leave</span>
                            </button>
                        </div>
                    </div>
                )}
                {!isMyProject && (
                    <div className="relative group">
                        <button className="text-gray-400 hover:text-gray-600 p-1">
                            <FiMoreHorizontal size={16} />
                        </button>
                        <div className="absolute right-0 top-6 bg-white rounded-lg shadow-lg border border-gray-200 p-2 min-w-[120px] hidden group-hover:block z-10">
                            <button
                                onClick={() => navigate(`/projects/edit/${project.proj_id}`)}
                                className="flex items-center space-x-2 w-full p-2 text-sm text-gray-700 hover:bg-gray-50 rounded"
                            >
                                <FiEdit2 size={14} />
                                <span>Edit</span>
                            </button>
                            <button
                                onClick={() => console.log("Delete Project")}
                                className="flex items-center space-x-2 w-full p-2 text-sm text-red-600 hover:bg-red-50 rounded"
                            >
                                <FiTrash2 size={14} />
                                <span>Archive</span>
                            </button>
                        </div>
                    </div>
                )}
            </div>


            <h3 className="font-semibold text-gray-900 mb-1">{project.proj_name}</h3>
            <p className="text-sm text-gray-600 mb-3">By {clubName}</p>

            <div className="flex justify-between items-center">
                <button
                    onClick={ async () => {
                        await toggleProjectStatusAPI(project.proj_id);
                        await onStatusChange();
                    }
                }  // Fixed: use arrow function
                    className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                        project.proj_status === 'I'
                            ? 'bg-blue-100 text-gray-800 hover:bg-gray-200'
                            : 'bg-green-100 text-green-800 hover:bg-green-200'
                    }`}>
                    {project.proj_status === 'I' ? 'Mark Complete' : 'Completed'}
                </button>
                <button
                    onClick={() => navigate(`/projects/view/${project.proj_id}`)}
                    className="text-monash_blue hover:underline text-sm font-medium transition-colors"
                >
                    <div className="flex items-center justify-center">
                        <p>View Project</p>
                        <FiChevronRight size={16}/>
                    </div>
                </button>
            </div>
        </div>
    )
}
export default ProjectCard
