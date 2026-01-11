import {  NavLink } from 'react-router-dom'

const MyBanner = ({ username, postsCount, commentsCount}) => {



    return (
        <div className="border border-gray-100/50 bg-gray-dark rounded-lg p-6 flex items-center justify-between  flex-col md:flex-row gap-4">
            <div className="flex items-center gap-4">
                <img
                    src="/images/user.jpg"   // or dynamic user avatar
                    alt="User avatar"
                    className="w-12 h-12 rounded-full object-cover"
                />  

                <div>
                    <h2 className="font-semibold ">
                        {username}
                    </h2>
                    <p className="text-sm text-neutral-400">
                        User profile
                    </p>
                </div>
            </div>

            <div className="flex gap-2">

                <NavLink to={`/${username}/dashboard/posts`}
                    className={({ isActive }) => isActive ? "rounded-md  border border-orange text-orange" : " rounded-md border border-neutral-500/30"} >
                    <p className="px-4 py-2 text-sm bg-neutral-500/10 t">
                        Posts {postsCount !== 0 && postsCount}
                    </p>
                </NavLink>
                
                    <NavLink to={`/${username}/dashboard/comments`}
                        className={({ isActive }) => isActive ? "rounded-md  border border-orange text-orange" : " rounded-md border border-neutral-500/30"} >
                        <p className="px-4 py-2 text-sm bg-neutral-500/10 t">
                            comments {commentsCount !== 0 && commentsCount}
                        </p>
                    </NavLink>
            </div>
        </div>
    )
}

export default MyBanner