import React, {useState} from 'react'
import { FiArrowLeft, FiX, FiPlus, FiClock, FiCalendar, FiMapPin, FiBell, FiUpload } from 'react-icons/fi'
import { Link, useNavigate } from "react-router-dom";
import {array, date, object, string} from 'yup';
import {message} from "antd";
import {addEventAPI} from "@/apis/event.jsx";
import {getUserInfoLS} from "@/utils/index.jsx";
const API_BASE_URL = 'https://task-backend-925111840449.australia-southeast2.run.app/api';

const AddEventPage = () => {
    const navigate = useNavigate();
    const userInfo = getUserInfoLS() || {};

    const [eventData, setEventData] = useState({
        event_name: '',
        event_desc: 'This is a placeholder event description',
        category: 'Networking',
        event_files: [],
        event_start_time: '01:00:00',
        event_start: '2025-12-10',
        event_end_time: '00:00:00',
        event_end: null,
        location: 'Docklands',
        club_id: userInfo.club_id,
        host_id: userInfo.acc_id,
        participants: []
    });

    const [errors, setErrors] = useState({});

    const validationSchema = object({
        event_name: string().required("Event name is required"),
        event_desc: string().required("Event description is required"),
        category: string().notRequired(),
        event_files: array().notRequired(),
        event_start_time: string().required("Event start time is required"),
        event_start: date().required("Event start date is required"),
        event_end_time: string().required("Event end time is required").test(
            'is-after-start',
            'End time must be after start time',
            function(value) {
                const { event_start_time } = this.parent;

                // If either value is missing, don't validate this rule
                if (!event_start_time || !value) return true;

                // Convert time strings to Date objects for comparison
                const start = new Date(`1970-01-01T${event_start_time}`);
                const end = new Date(`1970-01-01T${value}`);

                return end >= start;
            }
        ),
        event_end: date().required("Event end date is required"),
        location: string().required("Event location is required"),
    })

    const [categories, setCategories] = useState(['Sports', 'Party', 'Networking']);
    const [customCategory, setCustomCategory] = useState('');

    // Convert file to base64 for storage
    const fileToBase64 = (file) => {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.readAsDataURL(file);
            reader.onload = () => resolve(reader.result);
            reader.onerror = error => reject(error);
        });
    };

    const handleInputChange = (field, value) => {
        setEventData(prev => ({
            ...prev,
            [field]: value
        }));
    };

    const handleFileUpload = async (e) => {
        const files = Array.from(e.target.files);

        // Convert each file to base64
        const filesWithData = await Promise.all(
            files.map(async (file) => {
                const base64 = await fileToBase64(file);
                return {
                    id: Date.now() + Math.random(),
                    name: file.name,
                    type: file.type,
                    size: file.size,
                    base64, // Base64 string for display
                };
            })
        );

        setEventData(prev => ({
            ...prev,
            event_files: [...prev.event_files, ...filesWithData],
        }));
    };

    const handleDrop = async (e) => {
        e.preventDefault();
        const files = Array.from(e.dataTransfer.files);
        const filesWithData = await Promise.all(
            files.map(async (file) => {
                const base64 = await fileToBase64(file);
                return {
                    id: Date.now() + Math.random(),
                    name: file.name,
                    type: file.type,
                    size: file.size,
                    base64,
                };
            })
        );

        setEventData(prev => ({
            ...prev,
            event_files: [...prev.event_files, ...filesWithData]
        }));
    };

    const removeFile = (fileId) => {
        setEventData(prev => ({
            ...prev,
            event_files: prev.event_files.filter(file => file.id !== fileId)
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
            console.log(eventData);
            const res = await addEventAPI(eventData);
            // console.log('Event created:', eventData)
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
        if (customCategory.trim()) {
            setCategories([...categories, customCategory]);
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
                            ${errors.event_name 
                                ? 'text-red-700'
                                : 'text-gray-700'
                            }`}>
                                {errors.event_name
                                    ? errors.event_name
                                    : "Event Name*"
                                }
                            </label>
                            <input
                                type="text"
                                value={eventData.event_name}
                                onChange={(e) => handleInputChange('event_name', e.target.value)}
                                className={`w-full p-4 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-lg
                                ${errors.event_name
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
                            ${errors.event_desc
                                ? 'text-red-700'
                                : 'text-gray-700'
                            }`}>
                                {errors.event_desc
                                    ? errors.event_desc
                                    : "Event Description*"
                                }
                            </label>
                            <textarea
                                value={eventData.event_desc}
                                onChange={(e) => handleInputChange('event_desc', e.target.value)}
                                rows={4}
                                className={`w-full p-4 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none
                                ${errors.event_desc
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
                                value={customCategory}
                                onChange={(e) => setCustomCategory(e.target.value)}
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

                        {/* File Preview Gallery */}
                        {eventData.event_files.length > 0 && (
                            <div>
                                <h3 className="font-medium text-gray-700 mb-4">Uploaded Files ({eventData.event_files.length})</h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                                    {eventData.event_files.map((file) => (
                                        <div key={file.id} className="relative group border border-gray-200 rounded-lg overflow-hidden">
                                            {/* Image Preview */}
                                            {file.type.startsWith('image/') ? (
                                                <div className="aspect-square bg-gray-100">
                                                    <img
                                                        src={file.base64}
                                                        alt={file.name}
                                                        className="w-full h-full object-cover"
                                                    />
                                                </div>
                                            ) : (
                                                /* Document Preview */
                                                <div className="aspect-square bg-gray-100 flex items-center justify-center">
                                                    <div className="text-center">
                                                        <FiImage size={32} className="mx-auto text-gray-400 mb-2" />
                                                        <p className="text-xs text-gray-600 truncate px-2">{file.name}</p>
                                                        <p className="text-xs text-gray-400">
                                                            {(file.size / 1024 / 1024).toFixed(2)} MB
                                                        </p>
                                                    </div>
                                                </div>
                                            )}

                                            {/* Remove Button */}
                                            <button
                                                type="button"
                                                onClick={() => removeFile(file.id)}
                                                className="absolute top-2 right-2 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                                            >
                                                <FiX size={14} />
                                            </button>

                                            {/* File Info Overlay */}
                                            <div className="absolute bottom-0 left-0 right-0 bg-black bg-opacity-70 text-white p-2">
                                                <p className="text-xs truncate">{file.name}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                {/* File List for non-image files */}
                                <div className="mt-4 space-y-2">
                                    {eventData.event_files.map((file) => (
                                        <div key={file.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                                            <div className="flex items-center space-x-3">
                                                {file.type.startsWith('image/') ? (
                                                    <img
                                                        src={file.base64}
                                                        alt={file.name}
                                                        className="w-10 h-10 object-cover rounded"
                                                    />
                                                ) : (
                                                    <div className="w-10 h-10 bg-blue-100 rounded flex items-center justify-center">
                                                        <FiImage size={20} className="text-blue-600" />
                                                    </div>
                                                )}
                                                <div>
                                                    <p className="text-sm font-medium text-gray-700">{file.name}</p>
                                                    <p className="text-xs text-gray-500">
                                                        {(file.size / 1024 / 1024).toFixed(2)} MB • {file.type}
                                                    </p>
                                                </div>
                                            </div>
                                            <button
                                                type="button"
                                                onClick={() => removeFile(file.id)}
                                                className="text-red-500 hover:text-red-700 font-medium text-sm"
                                            >
                                                Remove
                                            </button>
                                        </div>
                                    ))}
                                </div>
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
                                        ${errors.event_start_time
                                            ? 'text-red-700'
                                            : 'text-gray-700'
                                    }`}>
                                        {errors.event_start_time
                                            ? errors.event_start_time
                                            : "Event Start Time*"
                                        }
                                    </label>
                                    <div className="relative">
                                        <FiClock className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                                        <input
                                            type="time"
                                            value={eventData.event_start_time}
                                            onChange={(e) => handleInputChange('event_start_time', e.target.value)}
                                            className={`w-full pl-12 pr-4 py-4 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent
                                                ${errors.event_start_time
                                                    ? 'border-red-300'
                                                    : 'border-gray-300'
                                                }
                                            `}
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className={`block text-sm font-medium mb-2
                                        ${errors.event_end_time
                                        ? 'text-red-700'
                                        : 'text-gray-700'
                                    }`}>
                                        {errors.event_end_time
                                            ? errors.event_end_time
                                            : "Event End Time*"
                                        }
                                    </label>
                                    <div className="relative">
                                        <FiClock className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                                        <input
                                            type="time"
                                            value={eventData.event_end_time}
                                            onChange={(e) => handleInputChange('event_end_time', e.target.value)}
                                            className={`w-full pl-12 pr-4 py-4 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent
                                                ${errors.event_end_time
                                                ? 'border-red-300'
                                                : 'border-gray-300'
                                            }
                                            `}
                                            min={eventData.startTime}
                                        />
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-4">
                                <div>
                                    <label className={`block text-sm font-medium mb-2
                                        ${errors.event_start
                                        ? 'text-red-700'
                                        : 'text-gray-700'
                                    }`}>
                                        {errors.event_start
                                            ? errors.event_start
                                            : "Event Start Date*"
                                        }
                                    </label>
                                    <div className="relative">
                                        <FiCalendar className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                                        <input
                                            type="date"
                                            value={eventData.event_start}
                                            onChange={(e) => handleInputChange('event_start', e.target.value)}
                                            className={`w-full pl-12 pr-4 py-4 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent
                                                ${errors.event_start
                                                ? 'border-red-300'
                                                : 'border-gray-300'
                                            }
                                            `}
                                            min={new Date().toISOString().split('T')[0]}
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className={`block text-sm font-medium mb-2
                                        ${errors.event_end
                                        ? 'text-red-700'
                                        : 'text-gray-700'
                                    }`}>
                                        {errors.event_end
                                            ? errors.event_end
                                            : "Event End Date*"
                                        }
                                    </label>
                                    <div className="relative">
                                        <FiCalendar className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                                        <input
                                            type="date"
                                            value={eventData.event_end}
                                            onChange={(e) => handleInputChange('event_end', e.target.value)}
                                            className={`w-full pl-12 pr-4 py-4 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent
                                                ${errors.event_end
                                                ? 'border-red-300'
                                                : 'border-gray-300'
                                                }
                                            `}
                                            min={eventData.event_start ? new Date(eventData.event_start).toISOString().split('T')[0] : new Date().toISOString().split('T')[0]}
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
