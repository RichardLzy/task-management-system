import EventCard from "@comp/event/EventCard.jsx";
import SectionHeader from "@comp/SectionHeader.jsx";
import {useEffect, useState} from "react";
import { FiSearch, FiFilter, FiPlus, FiArchive, FiChevronRight } from 'react-icons/fi';
import {useNavigate} from "react-router-dom";
import {getUserInfoLS} from "@/utils/index.jsx";
import {getEventsAPI} from "@/apis/event.jsx";
const API_BASE_URL = 'https://task-backend-925111840449.australia-southeast2.run.app/api';

const EventsPage = () => {
    const userInfo = getUserInfoLS() || {};
    const [searchTerm, setSearchTerm] = useState("");
    const [loading, setLoading] = useState(true);

    const navigate = useNavigate();
    const handleAddEvent = () => {
        navigate("/events/add");
    };

    // Sample data - replace with your actual data source
    const [eventsData, setEventsData] = useState([]);
    const [allEvents, setAllEvents] = useState([]);
    const fetchEvents = async () => {
        try {
            const response = await getEventsAPI();
            setEventsData(response.data || []);
            setAllEvents(response.data || []);
        } catch (e) {
            console.error(`Error fetching events: ${e}`);
        } finally {
            setLoading(false);
        }
    }

    useEffect( () => {
        const intervalId = setInterval(() => {
            fetchEvents();
        }, 5000);

        // Cleanup function - runs when component unmounts
        return () => {
            clearInterval(intervalId);
        };
    }, [])

    useEffect(() => {
        const q = searchTerm.trim().toLowerCase();
        if (!q) {
            setEventsData(allEvents);
        }
        const filtered = (allEvents || []).filter(event => {
            const name = (event.event_name || "").toLowerCase();
            const desc = (event.event_desc || "").toLowerCase();
            const category = (event.category || "").toLowerCase();
            const location = (event.location || "").toLowerCase();
            return name.includes(q) || desc.includes(q) || category.includes(q) || location.includes(q);
        });
        setEventsData(filtered);
    }, [allEvents, searchTerm]);

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-lg">Loading...</div>
            </div>
        );
    }
  return (
      <div className="min-h-screen md:p-6">
          <div className="max-w-4xl mx-auto">
              {/* Header */}
              <div className="mb-8">
                  <h1 className="text-2xl font-bold text-gray-900 mb-2">Events</h1>

                  {/* Search and Filter Bar */}
                  <div className="flex flex-col sm:flex-row gap-3 mb-6">
                      <div className="flex-1 relative">
                          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                              <FiSearch className="text-gray-400" />
                          </div>
                          <input
                              type="text"
                              placeholder="Search..."
                              value={searchTerm}
                              onChange={(e) => setSearchTerm(e.target.value)}
                              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          />
                      </div>
                      <button className="flex items-center justify-center px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-50">
                          <FiFilter className="mr-2" />
                          Filter
                      </button>
                  </div>
              </div>

              {/* My Events Section */}
              <section className="overflow-x-auto mb-8">
                  <SectionHeader title="My Club Events >" />
                  <div className="relative">
                      <div className="flex space-x-6 overflow-x-auto pb-6 scrollbar-hide">
                          <div className="flex justify-start items-center space-x-4">
                              {eventsData.filter(e => e.club_id === userInfo.club_id).length > 0 ? (
                                  eventsData.filter(e => e.club_id === userInfo.club_id).map(event => (
                                      <div key={event.id} className="flex-shrink-0 w-110">
                                          <EventCard event={event} type="myEvents" refreshEvent={fetchEvents} user={userInfo} />
                                      </div>
                                  ))
                              ) : (
                                  <div key="no-events">You have no events</div>
                              )}
                          </div>
                      </div>
                  </div>
              </section>

              {/* Other Events Section */}
              <section className="overflow-x-auto">
                  <SectionHeader title="Other Events >" />
                  <div className="relative">
                      <div className="flex space-x-6 overflow-x-auto pb-6 scrollbar-hide">
                          <div className="flex justify-start items-center space-x-4">
                              {eventsData.filter(e => e.club_id !== userInfo.club_id).length > 0 ? (
                                  eventsData.filter(e => e.club_id !== userInfo.club_id).map(event => (
                                      <div key={event.id} className="flex-shrink-0 w-110">
                                          <EventCard event={event} type="otherEvents" refreshEvent={fetchEvents} user={userInfo} />
                                      </div>
                                  ))
                              ) : (
                                  <div key="no-events">There is no events available at the moment</div>
                              )}
                          </div>
                      </div>
                  </div>
              </section>
              {/* Floating Action Button */}
              <button
                  onClick={() => {handleAddEvent()}}
                  className="fixed bottom-4 right-10 w-32 h-16 bg-blue-600 hover:bg-blue-700 text-white rounded-md shadow-lg hover:shadow-xl transition-all duration-200 flex items-center justify-center z-50"
              >
                  <FiPlus size={24} />
                  <p>Add Event</p>
              </button>
          </div>
      </div>
  )
}

export default EventsPage