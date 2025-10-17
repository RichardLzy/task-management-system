import {useNavigate} from "react-router-dom";
import {useState} from "react";
import {FiFilter, FiPlus, FiSearch} from "react-icons/fi";
import ProjectCard from "@/components/project/ProjectCard.jsx";
import SectionHeader from "@comp/SectionHeader.jsx";

const ProjectsPage = () => {
    const [searchTerm, setSearchTerm] = useState("");

    const navigate = useNavigate();
    const projectsData = {
        myProjects: [
            {
                id: 1,
                proj_name: 'Website Redesign',
                proj_desc: 'Update UI/UX for main page',
                proj_deadline: '2025/10/30',
                proj_status: 'I',
                club: 'Computer Science Club'
            },
            {
                id: 2,
                proj_name: 'API Setup',
                proj_desc: 'Setup all API endpoints',
                proj_deadline: '2025/10/17',
                proj_status: 'I',
                club: 'Computer Science Club'
            },
            {
                id: 3,
                proj_name: 'Task Management System',
                proj_desc: 'System designed for university students',
                proj_deadline: '2025/10/17',
                proj_status: 'I',
                club: 'Computer Science Club'
            }
        ],
        clubProjects: [
            {
                id: 1,
                proj_name: 'Integrate front and back ends',
                proj_desc: 'Meet up or call to connect the frontend with backend',
                proj_deadline: '2025/11/15',
                proj_status: 'I',
                club: 'IT Club'
            }
        ]
    };

    const handleStatusChange = (id) => {
        setProjects(projects.map(project =>
            project.id === id
                ? {
                    ...project,
                    proj_status: project.proj_status === 'I' ? 'C' : 'I'
                }
                : project
        ));
    };

    return (
        <div className="min-h-screen md:p-6">
            <div className="max-w-4xl mx-auto">
                {/* Header */}
                <div className="mb-8">
                    <h1 className="text-2xl font-bold text-gray-900 mb-2">Projects</h1>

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

                {/*Projects-the-user-is-part-of Section */}
                <section className="overflow-x-auto mb-8">
                    <SectionHeader title="My Projects >" />
                    <div className="relative">
                        <div className="flex space-x-6 pb-6">
                            <div className="flex justify-start items-center space-x-4">
                                {projectsData.myProjects.map(project => (
                                    <div key={project.id} className={"flex-shrink-0 w-110"}>
                                        <ProjectCard project={project} onStatusChange={handleStatusChange} type="myProjects" />
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>

                {/*Projects-the-user-made Section */}
                <section className="overflow-x-auto mb-8">
                    <SectionHeader title="Club Projects >" />
                    <div className="relative">
                        <div className="flex space-x-6 pb-6">
                            <div className="flex justify-start items-center space-x-4">
                                {projectsData.clubProjects.map(project => (
                                    <div key={project.id} className={"flex-shrink-0 w-110"}>
                                        <ProjectCard project={project} onStatusChange={handleStatusChange} type="clubProjects" />
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>

                {/* Floating Action Button */}
                <button
                    onClick={() => {navigate("/projects/form");}}
                    className="fixed bottom-4 right-10 w-32 h-16 bg-blue-600 hover:bg-blue-700 text-white rounded-md shadow-lg hover:shadow-xl transition-all duration-200 flex items-center justify-center z-50"
                >
                    <FiPlus size={24} />
                    <p>Add Project</p>
                </button>
            </div>
        </div>
    )
}

export default ProjectsPage