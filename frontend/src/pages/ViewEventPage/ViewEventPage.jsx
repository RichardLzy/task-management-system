import React from 'react'
import {FiArrowLeft, FiArrowRight} from "react-icons/fi";
import {useNavigate} from "react-router-dom";
import test_event from '../../assets/test_event.jpg'

const ViewEventPage = () => {
    const navigate = useNavigate();
    const [event, setEvent] = React.useState({
        name: "Late Night Party (No Alcohol)",
        description: "Join us for a Late Night Bio Bash — a fun, alcohol-free party hosted by the Biomedical Club! 🟡 Unwind after a long week with good music, games, and great company. Whether you're here to dance, meet new people, or just chill out with friends, this is the perfect space to connect and celebrate our shared passion for science and community. Snacks, mocktails, and late-night vibes provided — no lab coats required!\n",
        category: "Sports",
        files: [
            {
                id: 1760430432294.1868,
                name: "Screenshot 2024-11-16 232626.png",
                type: "image/png",
                size: 1282956,
                base64: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAABRQ"
            }
        ],
        startTime: "19:25",
        startDate: "2025-10-14",
        endTime: "20:25",
        endDate: "2025-10-14",
        location: "Clayton",
        club: "Biomedical Club"
    });
    // Format date to display like "01 Jun"
    const formatDate = (dateString) => {
        const date = new Date(dateString);
        const day = date.getDate().toString().padStart(2, '0');
        const month = date.toLocaleString('en-US', { month: 'short' });
        return { day, month };
    };

    // Format time from 24h to 12h format
    const formatTime = (timeString) => {
        const [hours, minutes] = timeString.split(':');
        const hour = parseInt(hours);
        const ampm = hour >= 12 ? 'PM' : 'AM';
        const formattedHour = hour % 12 || 12;
        return `${formattedHour}:${minutes} ${ampm}`;
    };

    // Check if event spans multiple days
    const isMultiDay = event.startDate !== event.endDate;

    const startDate = formatDate(event.startDate);
    const endDate = formatDate(event.endDate);
    const startTime = formatTime(event.startTime);
    const endTime = formatTime(event.endTime);

    return (
        <div className="min-h-screen p-4 md:p-6">
            <div className="hover:underline decoration-monash_blue pl-6 pb-6 ">
                <button
                    onClick={() => navigate('/events')}
                    className="flex items-center text-gray-600 hover:text-monash_blue hover:underline transition-colors text-lg"
                >
                    <FiArrowLeft size={20} />
                    <p>Back</p>
                </button>
            </div>
            <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-lg overflow-hidden">
                {/* Header Section */}
                <div className="bg-monash_blue text-white p-8">
                    <h1 className="text-4xl font-bold mb-2">{event.name}</h1>
                    <p className="text-xl opacity-90 mb-2">By {event.club}</p>
                    <span className="bg-white text-black px-3 py-1 rounded-full text-sm font-semibold mr-2">
                        {event.category}
                    </span>
                    <span className="bg-white text-black px-3 py-1 rounded-full text-sm font-semibold">
                        📍 {event.location}
                    </span>
                </div>

                <div className="p-8">
                    {/* Event Photos Section */}
                    <div className="mb-8">
                        <h2 className="text-2xl font-bold text-gray-800 mb-4">Event Photos</h2>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            {event.files && event.files.length > 0 ? (
                                event.files.map((file) => (
                                    <div key={file.id} className="bg-gray-200 h-48 rounded-lg flex items-center justify-center overflow-hidden">
                                        <img
                                            src={test_event}
                                            alt={file.name}
                                            className="w-full h-full object-cover"
                                        />
                                    </div>
                                ))
                            ) : (
                                // Fallback if no images
                                <>
                                    <div className="bg-gray-200 h-48 rounded-lg flex items-center justify-center">
                                        <span className="text-gray-500">No photos yet</span>
                                    </div>
                                    <div className="bg-gray-200 h-48 rounded-lg flex items-center justify-center">
                                        <span className="text-gray-500">Add some photos!</span>
                                    </div>
                                    <div className="bg-gray-200 h-48 rounded-lg flex items-center justify-center">
                                        <span className="text-gray-500">Event gallery</span>
                                    </div>
                                </>
                            )}
                        </div>
                    </div>

                    {/* Event Description */}
                    <div className="mb-8">
                        <h2 className="text-2xl font-bold text-gray-800 mb-4">Event Description</h2>
                        <div className="bg-gray-50 p-6 rounded-lg border-l-4 border-monash_blue">
                            <p className="text-gray-700 leading-relaxed whitespace-pre-line">
                                {event.description}
                            </p>
                        </div>
                    </div>

                    <div className="border-t border-gray-200 my-8"></div>

                    {/* Event Time */}
                    <div className="mb-8">
                        <h2 className="text-2xl font-bold text-gray-800 mb-6">Event Time</h2>
                        <div className="bg-monash_blue text-white rounded-xl p-6 shadow-lg">
                            <div className="flex flex-col md:flex-row items-center justify-between">
                                {/* Start Date */}
                                <div className="text-center mb-4 md:mb-0">
                                    <div className="text-5xl font-bold">{startDate.day}</div>
                                    <div className="text-lg">{startDate.month}</div>
                                </div>

                                {/* Dots separator for multi-day events */}
                                {isMultiDay && (
                                    <>
                                        <div className="hidden md:flex items-center">
                                            <div className="w-2 h-2 bg-white rounded-full mx-2"></div>
                                            <div className="w-2 h-2 bg-white rounded-full mx-2"></div>
                                            <div className="w-2 h-2 bg-white rounded-full mx-2"></div>
                                        </div>

                                        {/* End Date */}
                                        <div className="text-center mb-4 md:mb-0">
                                            <div className="text-5xl font-bold">{endDate.day}</div>
                                            <div className="text-lg">{endDate.month}</div>
                                        </div>
                                    </>
                                )}

                                <div className="hidden md:block border-l border-white h-16 mx-6"></div>

                                {/* Start Time */}
                                <div className="text-center mb-4 md:mb-0">
                                    <div className="text-2xl font-semibold mb-2">From</div>
                                    <div className="text-3xl font-bold bg-white text-black px-4 py-2 rounded-lg">
                                        {startTime}
                                    </div>
                                </div>

                                <div className="my-4 md:my-0 flex items-center justify-between">
                                    <FiArrowRight size={30} />
                                </div>

                                {/* End Time */}
                                <div className="text-center">
                                    <div className="text-2xl font-semibold mb-2">To</div>
                                    <div className="text-3xl font-bold bg-white text-black px-4 py-2 rounded-lg">
                                        {endTime}
                                    </div>
                                </div>
                            </div>

                            {/* Single date display for single-day events */}
                            {!isMultiDay && (
                                <div className="text-center mt-4">
                                    <div className="text-lg opacity-90">
                                        {new Date(event.startDate).toLocaleDateString('en-US', {
                                            weekday: 'long',
                                            year: 'numeric',
                                            month: 'long',
                                            day: 'numeric'
                                        })}
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Location */}
                    <div className="mb-8">
                        <h2 className="text-2xl font-bold text-gray-800 mb-4">Location</h2>
                        <div className="bg-gray-50 p-4 rounded-lg border-l-4 border-monash_blue">
                            <div className="flex items-center">
                                <span className="text-2xl mr-3">📍</span>
                                <span className="text-lg font-semibold text-gray-700">{event.location}</span>
                            </div>
                        </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex flex-col sm:flex-row gap-4 mt-8 w-full items-center justify-center">
                        <button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition duration-200 mx-auto w-1/4">
                            Join Now
                        </button>
                    </div>
                </div>
            </div>

        </div>
    )
}
export default ViewEventPage
