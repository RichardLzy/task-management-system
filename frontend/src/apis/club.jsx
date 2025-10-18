import { baseAPI } from "@/utils"

export function getClub(id) {
    return baseAPI({
        url: `https://task-backend-925111840449.australia-southeast2.run.app/api/clubs/${id}`,
        method: 'GET',
    });
}