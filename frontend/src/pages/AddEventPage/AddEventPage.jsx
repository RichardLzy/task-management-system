import React, {useState} from 'react'
import { FiArrowLeft, FiX, FiPlus, FiClock, FiCalendar, FiMapPin, FiBell, FiUpload } from 'react-icons/fi'
import { Link, useNavigate } from "react-router-dom";
import {array, date, number, object, string} from 'yup';

const AddEventPage = () => {
    const navigate = useNavigate();
    const [eventData, setEventData] = useState({
        name: '',
        description: '',
        category: '',
        files: [],
        startTime: null,
        startDate: null,
        endTime: null,
        endDate: null,
        location: '',
        notifyBefore: 30
    });

    const [errors, setErrors] = useState({});

    const validationSchema = object({
        name: string().required("Event name is required"),
        description: string().required("Event description is required"),
        category: string().notRequired(),
        files: array().notRequired(),
        startTime: string().required("Event start time is required"),
        startDate: date().required("Event start date is required"),
        endTime: string().required("Event end time is required"),
        endDate: date().required("Event end date is required"),
        location: string().required("Event location is required"),
        notifyBefore: number().required("Notify before is required"),
    })

    const [categories, setCategories] = useState(['Sports', 'Party', 'Networking']);

    const handleInputChange = (field, value) => {
        setEventData(prev => ({
            ...prev,
            [field]: value
        }));
    };

    const handleFileUpload = (e) => {
        const files = Array.from(e.target.files);
        setEventData(prev => ({
            ...prev,
            files: [...prev.files, ...files]
        }));
    };

    const handleDrop = (e) => {
        e.preventDefault();
        const files = Array.from(e.dataTransfer.files);
        setEventData(prev => ({
            ...prev,
            files: [...prev.files, ...files]
        }));
    };

    const handleDragOver = (e) => {
        e.preventDefault();
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        // Handle event creation logic here
        try {
            await validationSchema.validate(eventData, { abortEarly: false });
            console.log('Event created:', eventData);
            navigate('/events'); // Redirect back to events page
        } catch (error) {
            const newError = {}
            error.inner.forEach((err) => {
                newError[err.path] = err.message;
            });
            setErrors(newError);
        }
    };

    const addCustomCategory = () => {
        if (eventData.customCategory.trim()) {
            // setEventData(prev => ({
            //     ...prev,
            //     category: prev.customCategory,
            //     customCategory: ''
            // }));
            setCategories([...categories, eventData.customCategory]);
        }
    };

    return (
        <div className="min-h-screen p-4 md:p-6">
            <div className="hover:underline decoration-monash_blue pl-6 ">
                <button
                    onClick={() => navigate('/events')}
                    className="flex items-center text-gray-600 hover:text-monash_blue hover:underline transition-colors text-lg"
                >
                    <FiArrowLeft size={20} />
                    <p>Back</p>
                </button>
            </div>
            <div className="flex justify-between items-center p-6 border-b border-gray-200">
                <h1 className="text-2xl font-bold text-gray-900">Add Event</h1>
                <button
                    onClick={() => {navigate('/events')}}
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

                        {/* Event Name */}
                        <div className="mb-6">
                            <label className={`block text-sm font-medium mb-3
                            ${errors.name 
                                ? 'text-red-700'
                                : 'text-gray-700'
                            }`}>
                                {errors.name
                                    ? errors.name
                                    : "Event Name*"
                                }
                            </label>
                            <input
                                type="text"
                                value={eventData.name}
                                onChange={(e) => handleInputChange('name', e.target.value)}
                                className={`w-full p-4 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-lg
                                ${errors.name
                                    ? 'border-red-300'
                                    : 'border-gray-300'
                                }
                                `}
                                placeholder="Enter event name"
                            />
                        </div>

                        {/* Event Description */}
                        <div>
                            <label className={`block text-sm font-medium mb-3
                            ${errors.description
                                ? 'text-red-700'
                                : 'text-gray-700'
                            }`}>
                                {errors.description
                                    ? errors.description
                                    : "Event Description*"
                                }
                            </label>
                            <textarea
                                value={eventData.description}
                                onChange={(e) => handleInputChange('description', e.target.value)}
                                rows={4}
                                className={`w-full p-4 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none
                                ${errors.description
                                    ? 'border-red-300'
                                    : 'border-gray-300'
                                }
                                `}
                                placeholder="Enter event description"
                            />
                        </div>
                    </section>

                    {/* Categories Section */}
                    <section className="bg-white rounded-2xl p-6 shadow-sm">
                        <h2 className="text-xl font-semibold text-gray-900 mb-6">Categories</h2>
                        <div className="flex flex-wrap gap-3 mb-6">
                            {categories.map(category => (
                                <button
                                    key={category}
                                    type="button"
                                    onClick={() => handleInputChange('category', category)}
                                    className={`px-6 py-3 rounded-full border-2 transition-all ${
                                        eventData.category === category
                                            ? 'bg-blue-100 border-blue-500 text-blue-700 font-medium'
                                            : 'bg-gray-100 border-gray-300 text-gray-700 hover:bg-gray-200'
                                    }`}
                                >
                                    {category}
                                </button>
                            ))}
                        </div>

                        {/* Create New Category */}
                        <div className="flex gap-3">
                            <input
                                type="text"
                                value={eventData.customCategory}
                                onChange={(e) => handleInputChange('customCategory', e.target.value)}
                                placeholder="Create New"
                                className="flex-1 p-4 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            />
                            <button
                                type="button"
                                onClick={addCustomCategory}
                                className="px-6 py-4 bg-gray-100 border border-gray-300 rounded-xl hover:bg-gray-200 transition-colors flex items-center"
                            >
                                <FiPlus size={24} />
                            </button>
                        </div>
                    </section>

                    {/* Divider */}
                    <div className="border-t border-gray-200"></div>

                    {/* Add File Section */}
                    <section className="bg-white rounded-2xl p-6 shadow-sm">
                        <h2 className="text-xl font-semibold text-gray-900 mb-6">Add File</h2>
                        <div
                            onDrop={handleDrop}
                            onDragOver={handleDragOver}
                            className="border-2 border-dashed border-gray-300 rounded-xl p-12 text-center hover:border-gray-400 transition-colors cursor-pointer"
                        >
                            <input
                                type="file"
                                multiple
                                onChange={handleFileUpload}
                                className="hidden"
                                id="file-upload"
                            />
                            <label
                                htmlFor="file-upload"
                                className="cursor-pointer block"
                            >
                                <FiUpload size={48} className="mx-auto text-gray-400 mb-4" />
                                <p className="text-gray-600 text-lg mb-2">Or drag and drop files</p>
                                <p className="text-gray-500">PNG, JPG, PDF up to 10MB</p>
                            </label>
                        </div>

                        {/* File List */}
                        {eventData.files.length > 0 && (
                            <div className="mt-6 space-y-3">
                                <h3 className="font-medium text-gray-700 mb-2">Uploaded Files:</h3>
                                {eventData.files.map((file, index) => (
                                    <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                                        <span className="text-gray-700">{file.name}</span>
                                        <button
                                            type="button"
                                            onClick={() => handleInputChange('files', eventData.files.filter((_, i) => i !== index))}
                                            className="text-red-500 hover:text-red-700 font-medium"
                                        >
                                            Remove
                                        </button>
                                    </div>
                                ))}
                            </div>
                        )}
                    </section>

                    {/* Divider */}
                    <div className="border-t border-gray-200"></div>

                    {/* Time & Location Section */}
                    <section className="bg-white rounded-2xl p-6 shadow-sm">
                        <h2 className="text-xl font-semibold text-gray-900 mb-6">Time & Location</h2>

                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
                            {/* Start Time & Date */}
                            <div className="space-y-4">
                                <div>
                                    <label className={`block text-sm font-medium mb-2
                                        ${errors.startTime
                                            ? 'text-red-700'
                                            : 'text-gray-700'
                                    }`}>
                                        {errors.startTime
                                            ? errors.startTime
                                            : "Event Start Time*"
                                        }
                                    </label>
                                    <div className="relative">
                                        <FiClock className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                                        <input
                                            type="time"
                                            value={eventData.startTime}
                                            onChange={(e) => handleInputChange('startTime', e.target.value)}
                                            className={`w-full pl-12 pr-4 py-4 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent
                                                ${errors.startTime
                                                    ? 'border-red-300'
                                                    : 'border-gray-300'
                                                }
                                            `}
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className={`block text-sm font-medium mb-2
                                        ${errors.endTime
                                        ? 'text-red-700'
                                        : 'text-gray-700'
                                    }`}>
                                        {errors.endTime
                                            ? errors.endTime
                                            : "Event End Time*"
                                        }
                                    </label>
                                    <div className="relative">
                                        <FiClock className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                                        <input
                                            type="time"
                                            value={eventData.endTime}
                                            onChange={(e) => handleInputChange('endTime', e.target.value)}
                                            className={`w-full pl-12 pr-4 py-4 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent
                                                ${errors.endTime
                                                ? 'border-red-300'
                                                : 'border-gray-300'
                                            }
                                            `}
                                        />
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-4">
                                <div>
                                    <label className={`block text-sm font-medium mb-2
                                        ${errors.startDate
                                        ? 'text-red-700'
                                        : 'text-gray-700'
                                    }`}>
                                        {errors.startDate
                                            ? errors.startDate
                                            : "Event Start Date*"
                                        }
                                    </label>
                                    <div className="relative">
                                        <FiCalendar className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                                        <input
                                            type="date"
                                            value={eventData.startDate}
                                            onChange={(e) => handleInputChange('startDate', e.target.value)}
                                            className={`w-full pl-12 pr-4 py-4 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent
                                                ${errors.startDate
                                                ? 'border-red-300'
                                                : 'border-gray-300'
                                            }
                                            `}
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className={`block text-sm font-medium mb-2
                                        ${errors.endDate
                                        ? 'text-red-700'
                                        : 'text-gray-700'
                                    }`}>
                                        {errors.endDate
                                            ? errors.endDate
                                            : "Event End Date*"
                                        }
                                    </label>
                                    <div className="relative">
                                        <FiCalendar className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                                        <input
                                            type="date"
                                            value={eventData.endDate}
                                            onChange={(e) => handleInputChange('endDate', e.target.value)}
                                            className={`w-full pl-12 pr-4 py-4 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent
                                                ${errors.endDate
                                                ? 'border-red-300'
                                                : 'border-gray-300'
                                                }
                                            `}
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Location */}
                        <div>
                            <label className={`block text-sm font-medium mb-2
                                        ${errors.location
                                ? 'text-red-700'
                                : 'text-gray-700'
                            }`}>
                                {errors.location
                                    ? errors.location
                                    : "Event Location*"
                                }
                            </label>
                            <div className="relative">
                                <FiMapPin className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                                <input
                                    type="text"
                                    value={eventData.location}
                                    onChange={(e) => handleInputChange('location', e.target.value)}
                                    className={`w-full pl-12 pr-4 py-4 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent
                                        ${errors.location
                                        ? 'border-red-300'
                                        : 'border-gray-300'
                                        }
                                    `}
                                    placeholder="Enter event location"
                                />
                            </div>
                        </div>
                    </section>

                    {/* Divider */}
                    <div className="border-t border-gray-200"></div>

                    {/* Notification Section */}
                    <section className="bg-white rounded-2xl p-6 shadow-sm">
                        <h2 className="text-xl font-semibold text-gray-900 mb-6">Notification</h2>
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between p-4 bg-gray-50 rounded-xl space-y-4 sm:space-y-0">
                            <div className="flex items-center space-x-4">
                                <FiBell size={20} className="text-gray-600" />
                                <span className="text-gray-700">Notify participants</span>
                            </div>
                            <div className="flex items-center space-x-4">
                                <select
                                    value={eventData.notifyBefore}
                                    onChange={(e) => handleInputChange('notifyBefore', e.target.value)}
                                    className="border border-gray-300 rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                >
                                    <option value="30">30 min</option>
                                    <option value="60">1 hour</option>
                                    <option value="90">1 hour 30 min</option>
                                    <option value="120">2 hours</option>
                                    <option value="1440">1 day</option>
                                </select>
                                <span className="text-gray-600">before event starts</span>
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
                            Create Event
                        </button>
                    </div>
                </form>
            </div>
        </div>
    )
}
export default AddEventPage
