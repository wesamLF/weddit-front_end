import React, { useState } from 'react'
import SearchBar from './SearchBar'
import { NavLink } from 'react-router-dom'
import { useLogin } from '../context/LoginContext'
import { Menu, X } from 'lucide-react'
import Logout from './Logout'

const Nav = () => {

    const { loginInfo } = useLogin()
    const [open, setOpen] = useState(false);

    const linkClass = ({ isActive }) =>
        isActive ? "text-orange font-semibold" : "hover:text-orange transition";

    return (
        <nav className="px-main-paddding py-3 border-b border-orange text-base">
            <div className="flex items-center justify-between">
                {/* Logo */}
                <NavLink to="/home" className="flex items-center">
                    <img
                        src="/images/weddit.png"
                        alt="Logo"
                        className="h-s w-auto object-contain"
                    />
                </NavLink>

                {/* Desktop Menu */}
                <ul className="hidden md:flex items-center gap-6">
                    {loginInfo?.isLogin ? (
                        <>
                            <li>
                                <NavLink
                                    to={`${loginInfo.username}/dashboard/posts`}
                                    className={linkClass}
                                >
                                    Dashboard
                                </NavLink>
                            </li>
                            <li>
                                <NavLink
                                    to={`${loginInfo.username}/createpost`}
                                    className={linkClass}
                                >
                                    Create Post
                                </NavLink>
                            </li>
                        </>
                    ) : (
                        <>
                            <li>
                                <NavLink to="/login" className={linkClass}>
                                    Log in
                                </NavLink>
                            </li>
                            <li>
                                <NavLink to="/signup" className={linkClass}>
                                    Sign up
                                </NavLink>
                            </li>
                        </>
                    )}
                </ul>

                {/* Mobile Toggle */}
                <button
                    className="md:hidden"
                    onClick={() => setOpen(!open)}
                    aria-label="Toggle menu"
                >
                    {open ? <X size={28} /> : <Menu size={28} />}
                </button>
            </div>

            {/* Mobile Menu */}
            {open && (
                <ul className="md:hidden mt-4 flex flex-col gap-4 border-t pt-4">
                    {loginInfo?.isLogin ? (
                        <>
                            <li>
                                <NavLink
                                    to={`${loginInfo.username}/dashboard/posts`}
                                    className={linkClass}
                                    onClick={() => setOpen(false)}
                                >
                                    Dashboard
                                </NavLink>
                            </li>
                            <li>
                                <NavLink
                                    to={`${loginInfo.username}/createpost`}
                                    className={linkClass}
                                    onClick={() => setOpen(false)}
                                >
                                    Create Post
                                </NavLink>
                            </li>
                            <li className="md:hidden max-w-40">

                                {loginInfo?.isLogin ? <Logout /> : ""}
                            </li>
                        </>
                    ) : (
                        <>
                            <li>
                                <NavLink
                                    to="/login"
                                    className={linkClass}
                                    onClick={() => setOpen(false)}
                                >
                                    Log in
                                </NavLink>
                            </li>
                            <li>
                                <NavLink
                                    to="/signup"
                                    className={linkClass}
                                    onClick={() => setOpen(false)}
                                >
                                    Sign up
                                </NavLink>
                            </li>
                        </>
                    )}
                </ul>
            )}
        </nav>
    )
}

export default Nav