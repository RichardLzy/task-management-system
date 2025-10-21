import { baseAPI } from "@/utils"

export function getTasksAPI() {
    return baseAPI({
        url: 'https://task-backend-925111840449.australia-southeast2.run.app/api/tasks',
        method: 'GET',
    });
}

export function addTaskAPI(formdata) {
    return baseAPI({
        url: 'https://task-backend-925111840449.australia-southeast2.run.app/api/tasks',
        method: 'POST',
        data: formdata
    });
}

export function updateTaskAPI(formdata, taskId) {
    return baseAPI({
        url: `https://task-backend-925111840449.australia-southeast2.run.app/api/tasks/${taskId}/edit`,
        method: 'PUT',
        data: formdata
    });
}

export function deleteTaskAPI(taskId) {
    return baseAPI({
        url: `https://task-backend-925111840449.australia-southeast2.run.app/api/tasks/${taskId}`,
        method: 'DELETE',
    });
}

export function getClubTasks(clubId) {
    return baseAPI({
        url: `https://task-backend-925111840449.australia-southeast2.run.app/api/clubs/${clubId}/tasks`,
        method: 'GET',
    });
}

export function getProjectTasks(projectId) {
    return baseAPI({
        url: `https://task-backend-925111840449.australia-southeast2.run.app/api/projects/${projectId}/tasks`,
        method: 'GET',
    });
}