import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { object, date, string } from "yup";
import { FiArrowLeft, FiCalendar, FiX } from "react-icons/fi";
import { message } from "antd";
import { getUserInfoLS } from "@/utils/index.jsx";
import { createProjectAPI } from "@/apis/project.jsx";

const userInfo = getUserInfoLS() || {};

const ProjectFormPage = () => {
  const navigate = useNavigate();

  const [projectData, setProjectData] = useState({
    proj_name: "",
    proj_desc: "",
    proj_deadline: null, // "YYYY-MM-DD"
    proj_status: "I",    // I = In Progress, C = Completed
    club_id: userInfo.club_id,
  });

  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const today = new Date();
  const tzOffset = today.getTimezoneOffset() * 60000;
  const todayYMD = new Date(today - tzOffset).toISOString().slice(0, 10);

  const validationSchema = object({
    proj_name: string().required("Project name is required"),
    proj_desc: string().required("Project description is required"),
    proj_deadline: date().required("Project due date is required").test(
      "future-date", "Project due date is invalid", (v) => !!v && v >= today
    ),
  });

  const handleInputChange = (field, value) => {
    setProjectData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors({});
    setSubmitting(true);

    try {
      console.log(projectData.proj_deadline);
      // Validate first
      await validationSchema.validate(projectData, { abortEarly: false });

      // Submit to API
      await createProjectAPI(projectData);

      message.success("Project created");
      navigate("/projects");
    } catch (err) {
      // Collect Yup field errors
      const newErrors = {};
      if (Array.isArray(err?.inner) && err.inner.length) {
        for (const issue of err.inner) {
          if (issue.path && !newErrors[issue.path]) {
            newErrors[issue.path] = issue.message;
          }
        }
      } else if (err?.path) {
        newErrors[err.path] = err.message;
      } else {
        // Non-validation error (e.g., network/API)
        message.error("Failed to create project. Please try again.");
        // Optionally log: console.error(err);
      }
      setErrors(newErrors);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen p-4 md:p-6">
      {/* Back */}
      <div className="hover:underline decoration-monash_blue pl-6 ">
        <button
          onClick={() => navigate("/projects")}
          className="flex items-center text-gray-600 hover:text-monash_blue hover:underline transition-colors text-lg"
        >
          <FiArrowLeft size={20} />
          <p>Back</p>
        </button>
      </div>

      {/* Title Bar */}
      <div className="flex justify-between items-center p-6 border-b border-gray-200">
        <h1 className="text-2xl font-bold text-gray-900">Add Project</h1>
        <button
          onClick={() => navigate("/projects")}
          className="text-gray-400 hover:text-gray-600 transition-colors p-2"
          aria-label="Close"
        >
          <FiX size={24} />
        </button>
      </div>

      {/* Form */}
      <div className="max-w-4xl mx-auto px-6 py-8">
        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Information */}
          <section className="bg-white rounded-2xl p-6 shadow-sm">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">
              Information
            </h2>

            {/* Project Name */}
            <div className="mb-6">
              <label
                className={`block text-sm font-medium mb-3 ${
                  errors.proj_name ? "text-red-700" : "text-gray-700"
                }`}
              >
                {errors.proj_name ? errors.proj_name : "Project Name*"}
              </label>
              <input
                type="text"
                value={projectData.proj_name}
                onChange={(e) => handleInputChange("proj_name", e.target.value)}
                className={`w-full p-4 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-lg ${
                  errors.proj_name ? "border-red-300" : "border-gray-300"
                }`}
                placeholder="Enter project name"
              />
            </div>

            {/* Project Description */}
            <div>
              <label
                className={`block text-sm font-medium mb-3 ${
                  errors.proj_desc ? "text-red-700" : "text-gray-700"
                }`}
              >
                {errors.proj_desc ? errors.proj_desc : "Project Description*"}
              </label>
              <textarea
                value={projectData.proj_desc}
                onChange={(e) => handleInputChange("proj_desc", e.target.value)}
                rows={4}
                className={`w-full p-4 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none ${
                  errors.proj_desc ? "border-red-300" : "border-gray-300"
                }`}
                placeholder="Enter project description"
              />
            </div>
          </section>

          {/* Divider */}
          <div className="border-t border-gray-200"></div>

          {/* Deadline */}
          <section className="bg-white rounded-2xl p-6 shadow-sm">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">
              Project Deadline
            </h2>

            <div>
              <label
                className={`block text-sm font-medium mb-2 ${
                  errors.proj_deadline ? "text-red-700" : "text-gray-700"
                }`}
              >
                {errors.proj_deadline
                  ? errors.proj_deadline
                  : "Project Due Date*"}
              </label>
              <div className="relative">
                <FiCalendar
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                  size={20}
                />
                <input
                  type="date"
                  value={projectData.proj_deadline ?? ""}
                  onChange={(e) =>
                    handleInputChange("proj_deadline", e.target.value)
                  }
                  min={todayYMD}
                  className={`w-full pl-12 pr-4 py-4 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                    errors.proj_deadline ? "border-red-300" : "border-gray-300"
                  }`}
                />
              </div>
            </div>
          </section>

          {/* Actions */}
          <div className="flex space-x-4 pt-8 sticky bottom-0 py-4">
            <button
              type="button"
              onClick={() => navigate("/projects")}
              className="flex-1 py-4 px-6 border-2 border-gray-300 rounded-xl bg-gray-50 transition-colors font-medium"
              disabled={submitting}
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting}
              className={`flex-1 py-4 px-6 text-white rounded-xl transition-colors font-medium ${
                submitting
                  ? "bg-blue-400 cursor-not-allowed"
                  : "bg-blue-600 hover:bg-blue-700"
              }`}
            >
              {submitting ? "Creating..." : "Create Project"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ProjectFormPage;
