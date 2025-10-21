import React, {useEffect, useState} from 'react'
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
import {getClub} from "@/apis/club.jsx";
import {deleteEventAPI, joinEventAPI} from "@/apis/event.jsx";

const EventCard = ({ event, type, refreshEvent, user }) => {
    const navigate = useNavigate();
    const isMyEvent = type === 'myEvents';

    const [clubName, setClubName] = useState('');
    const fetchClub = async () => {
        try {
            const response = await getClub(event.club_id);
            setClubName(response.data.club_name || '');
        } catch (e) {
            console.error(`Error fetching club: ${e}`);
        }
    }

    // Format date for display
    const formatDate = (dateString) => {
        return new Date(dateString).toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric'
        });
    };

    useEffect(() => {
        fetchClub();
    }, []);


    return (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 mb-4 hover:shadow-md transition-shadow">
            <div className="aspect-square">
                {event.event_files[0]
                    ? (<img src={event.event_files[0].base64} alt={event.event_files[0].name} className="w-full h-full object-cover"/>)
                    : (<img src={test_event} alt={"placeholder"} className="w-full h-full object-cover"/>)
                }
            </div>
            <div className="flex justify-between items-start mb-3">
                <span className="text-sm font-medium text-gray-500">{formatDate(event.event_start)} - {formatDate(event.event_end)}</span>
                {(isMyEvent && user.role_id === 1) && (
                    <div className="relative group">
                        <button className="text-gray-400 hover:text-gray-600 p-1">
                            <FiMoreHorizontal size={16} />
                        </button>
                        <div className="absolute right-0 top-6 bg-white rounded-lg shadow-lg border border-gray-200 p-2 min-w-[120px] hidden group-hover:block z-10">
                            <button
                                onClick={ async () => {
                                    await deleteEventAPI(event.event_id)
                                    refreshEvent(); // Call the callback to refresh events
                                }
                                }
                                className="flex items-center space-x-2 w-full p-2 text-sm text-red-600 hover:bg-red-50 rounded"
                            >
                                <FiTrash2 size={14} />
                                <span>Delete</span>
                            </button>
                        </div>
                    </div>
                )}
            </div>

            <h3 className="font-semibold text-gray-900 mb-1">{event.event_name}</h3>
            <p className="text-sm text-gray-600 mb-1">By {clubName}</p>
            <div className="mb-3">
                <span className="bg-grey text-black py-1 rounded-full text-sm font-semibold mr-2">
                    Category: {event.category}
                </span>
                <span className="bg-white text-black px-3 py-1 rounded-full text-sm font-semibold">
                📍 {event.location}
                </span>
            </div>


            <div className="flex justify-between items-center">
                {isMyEvent ? (
                    <>
                        <div className="flex items-center text-gray-700">
                            <FiUsers className="mr-2" size={18} />
                            <span className="font-medium">{event.participants.length} Joined</span>
                        </div>
                        <button
                            onClick={() => {navigate(`/events/view/${event.event_id}`)}}
                            className="text-monash_blue hover:underline text-sm flex items-center transition-colors"
                        >
                            View Details
                            <FiChevronRight size={16} className="ml-1" />
                        </button>
                    </>
                ) : (
                    <>
                        <button
                            onClick={ async () => {
                                await joinEventAPI(event.event_id, user.acc_id);
                                refreshEvent();
                            }
                        }
                            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                            event.participants.includes(user.acc_id)
                                ? 'bg-green-100 text-green-800 hover:bg-green-200'
                                : 'bg-blue-100 text-blue-800 hover:bg-blue-200'
                        }`}>
                            {event.participants.includes(user.acc_id) ? 'Joined' : 'Join'}
                        </button>
                        <button
                            onClick={() => {navigate(`/events/view/${event.event_id}`)}}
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
