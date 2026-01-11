import React from 'react'
import Logout from './Logout'
import { NavLink } from 'react-router-dom'
import { useLogin } from '../context/LoginContext'

const UserSiderTools = ({username}) => {


    return (
        <div className='flex  '>

            {/* <div className="flex flex-col gap-4">
                <NavLink to={`/user/${username}/createpost`} className={({ isActive }) => isActive ? "active-sider-item" : "sider-item"}>Create Post</NavLink>
                <NavLink to={`/user/${username}/dashboard`}  className={({ isActive }) => isActive ? "active-sider-item" : "sider-item"}>Dashboard</NavLink>
                <NavLink to={"/home"} className={({ isActive }) => isActive ? "active-sider-item" : "sider-item"}>My Posts</NavLink>

            </div> */}


            <Logout />
        </div>
    )
}

export default UserSiderTools