import {baseAPI} from "@/utils/index.jsx";

export function addNotificationAPI(formdata) {
    return baseAPI({
        url: 'https://task-backend-925111840449.australia-southeast2.run.app/api/notifications',
        method: 'POST',
        data: formdata
    });
}