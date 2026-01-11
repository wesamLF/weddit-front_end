import { useLogin } from '../context/LoginContext'
import React from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../util/Api';
import { useMutation } from '@tanstack/react-query';
import toast from 'react-hot-toast';



const logoutUser = async () => {

    const res = await api.post("/logout");
    return res.data;
};

const Logout = () => {
    const navigate = useNavigate();

    const { setLoginInfo } = useLogin()


    const { mutate, isPending } = useMutation({
        mutationFn: logoutUser,

        onSuccess: () => {

            toast.success("Logged out successfully");
            localStorage.clear()
            setLoginInfo({ username: "", isLogin: false })
            navigate("/login")


        },

        onError: (error) => {
            // @ts-ignore
            toast.error(error?.response?.data || "Something went wrong");
        },
    });

    const handleLogout = () => {

        mutate();

    }
    return (
        <>
            <button
                onClick={handleLogout}
                disabled={isPending}
                className="w-full py-2 font-semibold  flex items-center justify-center gap-2  bg-red-500 rounded-lg hover:bg-red-400 transition cursor-pointer"
            >
                {isPending && (
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                )}
                {isPending ? "Logout..." : "Logout"}
            </button>
            
        </>
    )
}

export default Logout