import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FiFilter, FiPlus, FiSearch } from "react-icons/fi";
import ProjectCard from "@/components/project/ProjectCard.jsx";
import SectionHeader from "@comp/SectionHeader.jsx";
import { getUserInfoLS } from "@/utils/index.jsx";
import { getClubProjects, updateProjectAPI, deleteProjectAPI } from "@/apis/project.jsx";

const ProjectsPage = () => {
  const user = getUserInfoLS() || {};
  const navigate = useNavigate();

  const [searchTerm, setSearchTerm] = useState("");
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  const [allProjects, setAllProjects] = useState([]);

  // Fetch projects
  const fetchData = async () => {
    try {
      const projects = await getClubProjects(user.club_id);
      setProjects(projects.data || []);
      setAllProjects(projects.data || []);
    } catch (e) {
      console.error(`Error fetching data: ${e}`);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [user.club_id]);

  const cardType = user.role_id === 1 ? "clubProjects" : "myProjects";

  const handleStatusChange = async (id) => {
    try {
      // Find using proj_id
      const current = projects.find(p => p.proj_id === id);
      console.log(current);
      if (!current) {
        console.error(`handleStatusChange: project ${id} not found`);
        return;
      }

      const newStatus = current.proj_status === 'I' ? 'C' : 'I';

      const payload = {
        proj_name: current.proj_name,
        proj_desc: current.proj_desc,
        proj_deadline: new Date(current.proj_deadline).toISOString().slice(0, 10),
        proj_status: newStatus,
        club_id: current.club_id,
      };
      console.log(payload);
      await updateProjectAPI(id, payload);
      await fetchData(); // authoritative refresh
    } catch (error) {
      console.error('Error updating project status:', error?.response?.data ?? error);
    }
  };

  const handleArchive = async (id) => {
    try {
      await deleteProjectAPI(id);
      await fetchData(); // Refresh data
    } catch (error) {
      console.error('Error archiving project:', error);
    }
  };

  useEffect(() => {
    const q = searchTerm.trim().toLowerCase();
    if (!q) {
      setProjects(allProjects);
      return;
    }
    const filtered = (allProjects || []).filter(p => {
      const name = (p.proj_name || "").toLowerCase();
      const desc = (p.proj_desc || "").toLowerCase();
      const club = (p.club || "").toLowerCase?.() ?? "";
      return name.includes(q) || desc.includes(q) || club.includes(q);
    });
    setProjects(filtered);
  }, [searchTerm, allProjects]);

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

        <section className="mb-8">
          <SectionHeader title="My Projects >" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-6">
            {projects.map(project => (
              <div key={project.id} className={"flex-shrink-0 w-110"}>
                <ProjectCard project={project} onStatusChange={handleStatusChange} onArchive={handleArchive} type={cardType} />
              </div>
            ))}
          </div>
        </section>

        {/* Floating Action Button */}
        {user.role_id === 1 && (<button
          onClick={() => { navigate("/projects/form"); }}
          className="fixed bottom-4 right-10 w-32 h-16 bg-blue-600 hover:bg-blue-700 text-white rounded-md shadow-lg hover:shadow-xl transition-all duration-200 flex items-center justify-center z-50"
        >
          <FiPlus size={24} />
          <p>Add Project</p>
        </button>)}
      </div>
    </div>
  )
}

export default ProjectsPage;
