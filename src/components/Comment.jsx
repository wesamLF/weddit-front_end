import React from 'react'
import { Link } from 'react-router-dom'

const Comment = ({comment}) => {
    return (
        <div
            
            className="border border-gray rounded-md p-4"
        >
            <div className="flex items-center gap-2 mb-2 text-sm">
                <div className="w-6 h-6 bg-white rounded-full" />
                <Link
                    to={`/user/${comment?.ownerUsername}/posts`}
                    className="font-medium"
                >
                    @{comment?.ownerUsername}
                </Link>
            </div>

            <p className="text-base text-light wrap-break-word">
                {comment.content}
            </p>
        </div>
    )
}
export default Comment