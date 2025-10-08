import EventCard from "@comp/event/EventCard.jsx";
import SectionHeader from "@comp/event/SectionHeader.jsx";
import {useState} from "react";
import { FiSearch, FiFilter, FiPlus, FiArchive, FiChevronRight } from 'react-icons/fi';
import {useNavigate} from "react-router-dom";

const EventsPage = () => {
    const [searchTerm, setSearchTerm] = useState("");

    const navigate = useNavigate();
    const handleAddEvent = () => {
        navigate("/events/add");
    };

    // Sample data - replace with your actual data source
    const eventsData = {
        myEvents: [
            {
                id: 1,
                date: '30 May',
                title: 'Afternoon Open Barbecue',
                club: 'Computer Science Club',
                joined: 23,
                status: 'joined',
                archived: false
            },
            {
                id: 2,
                date: '02 Jan',
                title: 'Weekend Basketball Hangout',
                club: 'Computer Science Club',
                joined: 31,
                status: 'joined',
                archived: false
            }
        ],
        otherEvents: [
            {
                id: 3,
                date: '01 Jan',
                title: 'Late Night Party (No Alcohol)',
                club: 'Biomedical Club',
                status: 'available'
            },
            {
                id: 4,
                date: '17 Jan',
                title: 'Business Networking',
                club: 'Business Club',
                status: 'available'
            },
            {
                id: 5,
                date: '24 Jan',
                title: 'Volleyball Fun Time',
                club: 'Volleyball Club',
                status: 'joined'
            },
            {
                id: 6,
                date: '20 Jan',
                title: 'Manga Fun Time',
                club: 'Manga Club',
                status: 'joined'
            }
        ]
    };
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
                  <SectionHeader title="My Events >" />
                  <div className="relative">
                      <div className="flex space-x-6 overflow-x-auto pb-6 scrollbar-hide">
                          <div className="flex justify-start items-center space-x-4">
                              {eventsData.myEvents.map(event => (
                                  <div key={event.id} className={"flex-shrink-0 w-110"}>
                                      <EventCard event={event} type="myEvents" />
                                  </div>
                              ))}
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
                              {eventsData.otherEvents.map(event => (
                                  <div key={event.id} className={"flex-shrink-0 w-110"}>
                                      <EventCard event={event} type="otherEvents" />
                                  </div>
                              ))}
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