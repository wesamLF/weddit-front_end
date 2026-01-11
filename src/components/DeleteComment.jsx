import { useMutation, useQueryClient } from '@tanstack/react-query';
import { Loader2, Trash } from 'lucide-react'
import React from 'react'
import api from '../util/Api';
import toast from 'react-hot-toast';





const deleteComment = async ({ commentId }) => {
    console.log("commn", commentId)
    const res = await api.delete(`/comment/${commentId}`);
    return res.data;
};



const DeleteComment = ({ commentId }) => {


    const queryClient = useQueryClient();




    const { mutate, isPending } = useMutation({
        mutationFn: (commentId) => deleteComment({ commentId }),

        onSuccess: () => {

            toast.success("Comment has been deleted successfully");
            // @ts-ignore
            queryClient.invalidateQueries(["comments"]);


        },

        onError: (error) => {
            // @ts-ignore
            toast.error(error?.response?.data || "Something went wrong");
        },
    });



    const handleDeletePost = () => {
        mutate(commentId);

    }




    return (
        <button className={`relative group inline-block `} disabled={isPending} onClick={handleDeletePost}>
            {isPending ?   <Loader2 className="w-5 h-5 animate-spin" /> : <Trash className="text-red-300 cursor-pointer hover:text-red-400" size={20} /> }

           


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

export default DeleteComment