import React, { useState } from 'react'
import api from '../util/Api';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useLogin } from '../context/LoginContext';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';



const createCommentHandler = async ({ postId, content }) => {
    const { data } = await api.post(`/comment/${postId}`, { content });
    return data;
};


const CreateComment = ({ postId }) => {
    const [content, setContent] = useState("");
    const queryClient = useQueryClient();
    const { loginInfo } = useLogin();
    const navigate = useNavigate();

    const { mutate, isPending, isError, error } = useMutation({
        mutationFn: createCommentHandler,
        onSuccess: () => {
            toast.success("Comment created successfully");

            // @ts-ignore
            queryClient.invalidateQueries(["comments", postId]);
            setContent(""); // clear input
        },
        onError: (error) => {
            // @ts-ignore
            toast.error(error?.response?.data || "Something went wrong");
        },
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!loginInfo?.isLogin) {
            navigate("/login");
            return;
        }
        if (!content.trim()) return
        mutate({ postId, content });
    };

    return (
        <form onSubmit={handleSubmit} className="flex flex-col gap-2 mb-6 px-2 ">
            <textarea
                className={`border bg-gray-dark/50  focus:border-amber-400 rounded-md p-2 w-full resize-none ${!loginInfo?.isLogin ? "opacity-10" : ""} `}
                placeholder="Write a comment..."
                value={content}
                onChange={(e) => setContent(e.target.value)}
                rows={3}
                disabled={!loginInfo?.isLogin}
            />
            <button
                type="submit"
                disabled={isPending}
                className="w-full py-2 mt-2 font-semibold  flex items-center justify-center gap-2 text-white bg-gray-600 rounded-lg hover:bg-gray-500 transition"
            >
                {isPending && (
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                )}
                {isPending ? "Creating Commment..." : "Comment"}
            </button>
            {isError ? <p className='text-red-500'>
                Wrong username or password</p> : <></>}
        </form>



    );
};

export default CreateComment