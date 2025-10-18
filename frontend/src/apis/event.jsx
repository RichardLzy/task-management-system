// Put user related requests

import { baseAPI } from "@/utils"

export function getEventAPI() {
    return baseAPI({
        url: 'https://task-backend-925111840449.australia-southeast2.run.app/api/club_events',
        method: 'GET',
    });
}

export function deleteEventAPI(eventId) {
    return baseAPI({
        url: `https://task-backend-925111840449.australia-southeast2.run.app/api/club_events/${eventId}`,
        method: 'DELETE',
    });
}

// Add event
export function addEventAPI(formdata) {
    return baseAPI({
        url: 'https://task-backend-925111840449.australia-southeast2.run.app/api/club_events',
        method: 'POST',
        data: formdata
    });
}

