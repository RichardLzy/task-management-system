import React from 'react'
import {
    FiPlus,
    FiFilter,
    FiEdit,
    FiArchive,
    FiChevronRight,
    FiUsers,
    FiMoreHorizontal,
    FiEdit2,
    FiTrash2,
} from 'react-icons/fi';
import test_event from '../../assets/test_event.jpg'
import {useNavigate} from "react-router-dom";

const EventCard = ({ event, type }) => {
    const navigate = useNavigate();
    const isMyEvent = type === 'myEvents';
    const isJoined = event.status === 'joined';

    // Sample background images - replace with your actual image URLs
    const backgroundImages = {
        1: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80', // Barbecue
        2: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80', // Basketball
        3: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80', // Party
        4: 'https://images.unsplash.com/photo-1559136555-9303baea8ebd?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80', // Networking
        5: 'https://images.unsplash.com/photo-1638240072356-6d784e9a981a?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80', // Volleyball
    };

    return (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 mb-4 hover:shadow-md transition-shadow">
            <img src={backgroundImages[type]} alt="" />
            <div className="flex justify-between items-start mb-3">
                <span className="text-sm font-medium text-gray-500">{event.date}</span>
                {isMyEvent && (
                    <div className="relative group">
                        <button className="text-gray-400 hover:text-gray-600 p-1">
                            <FiMoreHorizontal size={16} />
                        </button>
                        <div className="absolute right-0 top-6 bg-white rounded-lg shadow-lg border border-gray-200 p-2 min-w-[120px] hidden group-hover:block z-10">
                            <button
                                onClick={() => console.log("Edit Project")}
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


            <h3 className="font-semibold text-gray-900 mb-1">{event.title}</h3>
            <p className="text-sm text-gray-600 mb-3">By {event.club}</p>

            <div className="flex justify-between items-center">
                {isMyEvent ? (
                    <>
                        <div className="flex items-center text-gray-700">
                            <FiUsers className="mr-2" size={18} />
                            <span className="font-medium">{event.joined} Joined</span>
                        </div>
                        <button
                            onClick={() => {navigate(`/events/view/${event.id}`)}}
                            className="text-monash_blue hover:underline text-sm flex items-center transition-colors"
                        >
                            View Details
                            <FiChevronRight size={16} className="ml-1" />
                        </button>
                    </>
                ) : (
                    <>
                        <button className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                            isJoined
                                ? 'bg-green-100 text-green-800 hover:bg-green-200'
                                : 'bg-blue-100 text-blue-800 hover:bg-blue-200'
                        }`}>
                            {isJoined ? 'Joined' : 'Join'}
                        </button>
                        <button
                            onClick={() => {navigate(`/events/view/${event.id}`)}}
                            className="text-monash_blue hover:underline text-sm flex items-center transition-colors"
                        >
                            View Details
                            <FiChevronRight size={16} className="ml-1" />
                        </button>
                    </>
                )}
            </div>
        </div>
    )
}
export default EventCard
