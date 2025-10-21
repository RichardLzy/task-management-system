import {baseAPI} from "@/utils/index.jsx";

export function getAllProjectsAPI() {
    return baseAPI({
        url: `https://task-backend-925111840449.australia-southeast2.run.app/api/projects`,
        method: 'GET',
    });
}


export function getProjectAPI(projectId) {
    return baseAPI({
        url: `https://task-backend-925111840449.australia-southeast2.run.app/api/projects/${projectId}`,
        method: 'GET',
    });
}

// Create a new project
export function createProjectAPI(formdata) {
    return baseAPI({
        url: 'https://task-backend-925111840449.australia-southeast2.run.app/api/projects',
        method: 'POST',
        data: formdata,
    });
}

// Update a project
export function updateProjectAPI(projectId, formdata) {
    return baseAPI({
        url: `https://task-backend-925111840449.australia-southeast2.run.app/api/projects/${projectId}`,
        method: 'PUT',
        data: formdata,
    });
}

// Delete a project
export function deleteProjectAPI(projectId) {
    return baseAPI({
        url: `https://task-backend-925111840449.australia-southeast2.run.app/api/projects/${projectId}`,
        method: 'DELETE',
    });
}

// Get club projects
export function getClubProjectsAPI(clubId) {
    return baseAPI({
        url: `https://task-backend-925111840449.australia-southeast2.run.app/api/clubs/${clubId}/projects`,
        method: 'GET',
    });
}

export function toggleProjectStatusAPI(projectId) {
    return baseAPI({
        url: `https://task-backend-925111840449.australia-southeast2.run.app/api/projects/${projectId}/toggle_status`,
        method: 'PUT',
    });
}