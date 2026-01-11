import { useLogin } from '../context/LoginContext'
import { NavLink } from 'react-router-dom'
import UserSiderTools from './UserSiderTools'
import Logout from './Logout'

const Sider = () => {
    const { loginInfo } = useLogin()
    return (
        <div className=" md:min-w-46 md:border-e border-orange md:pe-main-padding text-base py-8 md:py-section-padding">
            <div className="flex-none flex flex-col h-full justify-bedtween border-b md:border-0 border-orange">
                <div className='flex md:flex-col gap-4 '>
                    <NavLink to={"/home"} className={({ isActive }) => isActive ? "active-sider-item" : "sider-item"}>Home</NavLink>
                    <NavLink to={"/trending"} className={({ isActive }) => isActive ? "active-sider-item" : "sider-item"}>Trending</NavLink>
                    <NavLink to={"/new"} className={({ isActive }) => isActive ? "active-sider-item" : "sider-item"}>New</NavLink>
                </div>
                <div className="hidden md:flex items-end  h-full">

                    {loginInfo?.isLogin ? <Logout /> : ""}
                </div>

            </div>
        </div>

    )
}

export default Sider