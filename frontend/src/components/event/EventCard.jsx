import React from 'react'
import { FiPlus, FiFilter, FiEdit, FiArchive, FiChevronRight, FiUsers } from 'react-icons/fi';
import test_event from '../../assets/test_event.jpg'

const EventCard = ({ event, type }) => {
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

    const backgroundImage = backgroundImages[event.id];

    return (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 mb-4 hover:shadow-md transition-shadow">
            <img src={test_event} alt="event" className="shadow-md rounded-md mb-3 w-full h-1/2" />
            <div className="flex justify-between items-start mb-3">
                <span className="text-sm font-medium text-gray-500">{event.date}</span>
                {isMyEvent && (
                    <button className="text-monash_blue hover:underline transition-colors">
                        <div className="flex items-center justify-center">
                            <FiEdit size={16}/>
                            <p>Edit</p>
                        </div>

                    </button>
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
                        <button className="text-red-600 hover:underline text-sm font-medium transition-colors">
                            Archive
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
                        <button className="text-monash_blue hover:underline text-sm flex items-center transition-colors">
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
