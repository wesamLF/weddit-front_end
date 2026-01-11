import React from 'react'

const UserTag = ({ username, postsCount }) => {
    return (
        <div className='flex items-cendter flex-col gap-6 w-60 max-h-60 p-4 bg-navy text-light'>
            <div className=" flex flex-wrap items-center gap-4">
                <div className="w-20 h-20 bg-white rounded-full"></div>
                <h3 className='text-xl text-wrap'>{username}</h3>
  
            </div>
                <p>posts: {postsCount}</p>

        </div>
    )
}

export default UserTag