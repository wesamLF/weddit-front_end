import { Loader2, Trash } from 'lucide-react'
import React from 'react'
import api from '../util/Api';
import { useQueryClient, useMutation } from '@tanstack/react-query';
import toast from 'react-hot-toast';








const deletePost = async (postId) => {
    const res = await api.delete(`/delete/${postId}`);
    return res.data;
};




const DeletePost = ({ postId }) => {

    const queryClient = useQueryClient();

    const { mutate, isPending } = useMutation({
        mutationFn: (payload) => deletePost(payload),

        onSuccess: () => {

            toast.success("Post has been deleted successfully");
            // @ts-ignore
            queryClient.invalidateQueries(["posts"]);


        },

        onError: (error) => {
            // @ts-ignore
            toast.error(error?.response?.data || "Something went wrong");
        },
    });

    const handleDeletePost = () => {
        mutate(postId);

    }


    return (
        <button className=" relative group inline-block" onClick={handleDeletePost}>
            {isPending ? <Loader2 className="w-5 h-5 animate-spin" /> : <Trash className="text-red-300 cursor-pointer hover:text-red-400" size={20} />}


            <span
                className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 hidden group-hover:block
           bg-gray-800 text-white text-base rounded py-1 px-2
           whitespace-nowrap
           transition-opacity duration-200"
            >
                delete
            </span>
        </button>
    )
}

export default DeletePost