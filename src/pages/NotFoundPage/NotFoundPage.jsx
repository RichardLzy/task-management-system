import React from 'react'
import {Link} from "react-router-dom";

const NotFoundPage = () => {
    return (
        <>
            <div className="flex items-center justify-center text-xl pb-2">
                <h1>Not Found Page ❌</h1>
            </div>
            <div className="flex items-center justify-center text-xl">
                <Link to="/" className="text-gray-600 hover:text-monash_blue text-sm flex items-center transition-colors">
                    <button className={"px-4 py-2 rounded-md text-sm font-medium bg-blue-100 text-blue-800 hover:bg-blue-200"}>
                        Go back home
                    </button>
                </Link>
            </div>
        </>
    )
}
export default NotFoundPage
