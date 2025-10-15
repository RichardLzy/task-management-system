import React, {useState} from 'react'
import {useNavigate} from "react-router-dom";
import {date, object, string} from "yup";
import {FiArrowLeft, FiCalendar, FiClock, FiMapPin, FiPlus, FiUpload, FiX} from "react-icons/fi";

const ProjectFormPage = () => {
    const navigate = useNavigate();
    const [projectData, setProjectData] = useState({
        id: '',
        proj_name: '',
        proj_desc: '',
        proj_deadline: null,
        proj_status: 'I',
        club: ''
    });

    const [errors, setErrors] = useState({});

    const validationSchema = object({
        proj_name: string().required("Project name is required"),
        proj_desc: string().required("Project description is required"),
        proj_deadline: date().required("Project deadline is required"),
    })


    const handleInputChange = (field, value) => {
        setProjectData(prev => ({
            ...prev,
            [field]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        // Handle event creation logic here
        try {
            await validationSchema.validate(projectData, { abortEarly: false });
            console.log('Project created:', projectData);
            navigate('/projects'); // Redirect back to events page
        } catch (error) {
            const newError = {}
            error.inner.forEach((err) => {
                newError[err.path] = err.message;
            });
            setErrors(newError);
        }
    };

    return (
        <div className="min-h-screen p-4 md:p-6">
            <div className="hover:underline decoration-monash_blue pl-6 ">
                <button
                    onClick={() => navigate('/projects')}
                    className="flex items-center text-gray-600 hover:text-monash_blue hover:underline transition-colors text-lg"
                >
                    <FiArrowLeft size={20} />
                    <p>Back</p>
                </button>
            </div>
            <div className="flex justify-between items-center p-6 border-b border-gray-200">
                <h1 className="text-2xl font-bold text-gray-900">Add Project</h1>
                <button
                    onClick={() => {navigate('/projects')}}
                    className="text-gray-400 hover:text-gray-600 transition-colors p-2"
                >
                    <FiX size={24} />
                </button>
            </div>
            <div className="max-w-4xl mx-auto px-6 py-8">
                <form onSubmit={handleSubmit} className="space-y-8">
                    {/* Information Section */}
                    <section className="bg-white rounded-2xl p-6 shadow-sm">
                        <h2 className="text-xl font-semibold text-gray-900 mb-6">Information</h2>

                        {/* Project Name */}
                        <div className="mb-6">
                            <label className={`block text-sm font-medium mb-3
                            ${errors.proj_name
                                ? 'text-red-700'
                                : 'text-gray-700'
                            }`}>
                                {errors.proj_name
                                    ? errors.proj_name
                                    : "Project Name*"
                                }
                            </label>
                            <input
                                type="text"
                                value={projectData.proj_name}
                                onChange={(e) => handleInputChange('proj_name', e.target.value)}
                                className={`w-full p-4 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-lg
                                ${errors.proj_name
                                    ? 'border-red-300'
                                    : 'border-gray-300'
                                }
                                `}
                                placeholder="Enter project name"
                            />
                        </div>

                        {/* Project Description */}
                        <div>
                            <label className={`block text-sm font-medium mb-3
                            ${errors.proj_desc
                                ? 'text-red-700'
                                : 'text-gray-700'
                            }`}>
                                {errors.proj_desc
                                    ? errors.proj_desc
                                    : "Project Description*"
                                }
                            </label>
                            <textarea
                                value={projectData.proj_desc}
                                onChange={(e) => handleInputChange('proj_desc', e.target.value)}
                                rows={4}
                                className={`w-full p-4 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none
                                ${errors.proj_desc
                                    ? 'border-red-300'
                                    : 'border-gray-300'
                                }
                                `}
                                placeholder="Enter event description"
                            />
                        </div>
                    </section>

                    {/* Divider */}
                    <div className="border-t border-gray-200"></div>

                    {/* Deadline Section */}
                    <section className="bg-white rounded-2xl p-6 shadow-sm">
                        <h2 className="text-xl font-semibold text-gray-900 mb-6">Project Deadline</h2>

                        <div>
                            <label className={`block text-sm font-medium mb-2
                                        ${errors.proj_deadline
                                ? 'text-red-700'
                                : 'text-gray-700'
                            }`}>
                                {errors.proj_deadline
                                    ? errors.proj_deadline
                                    : "Event Start Date*"
                                }
                            </label>
                            <div className="relative">
                                <FiCalendar className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                                <input
                                    type="date"
                                    value={projectData.proj_deadline}
                                    onChange={(e) => handleInputChange('proj_deadline', e.target.value)}
                                    className={`w-full pl-12 pr-4 py-4 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent
                                                ${errors.proj_deadline
                                        ? 'border-red-300'
                                        : 'border-gray-300'
                                    }
                                            `}
                                />
                            </div>
                        </div>
                    </section>

                    {/* Action Buttons */}
                    <div className="flex space-x-4 pt-8 sticky bottom-0 py-4">
                        <button
                            type="button"
                            onClick={() => navigate('/events')}
                            className="flex-1 py-4 px-6 border-2 border-gray-300 rounded-xl bg-gray-50 transition-colors font-medium"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="flex-1 py-4 px-6 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors font-medium"
                        >
                            Create Project
                        </button>
                    </div>
                </form>
            </div>
        </div>
    )
}
export default ProjectFormPage
