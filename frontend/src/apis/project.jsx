import {baseAPI} from "@/utils/index.jsx";

export function getAllProjectsAPI() {
    return baseAPI({
        url: `https://task-backend-925111840449.australia-southeast2.run.app/api/projects`,
        method: 'GET',
    });
}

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