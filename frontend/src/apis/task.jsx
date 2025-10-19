import { baseAPI } from "@/utils"

export function getTasksAPI() {
    return baseAPI({
        url: 'https://task-backend-925111840449.australia-southeast2.run.app/api/tasks',
        method: 'GET',
    });
}