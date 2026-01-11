// @ts-nocheck

import React, { useEffect, useState } from 'react'
import api from '../util/Api';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { Settings2 } from 'lucide-react';
import toast from 'react-hot-toast';



const updateComment = async ({ commentId, content }) => {
    console.log("cid", commentId)
    console.log("content", content)

    const res = await api.put(`/comment/${commentId}`, {
        content

    });
    return res.data;
};



const EditMyComment = ({ commentId }) => {



    const [open, setOpen] = useState(false);
    const [formData, setFormData] = useState({
        commentId: commentId,
        content: ""
    });

    const queryClient = useQueryClient();



    const { mutate, isPending, isError, error } = useMutation({

        mutationFn: (payload) => updateComment(payload),

        onSuccess: () => {
            toast.success("Comment has been updated successfully");

            setOpen(false);
            queryClient.invalidateQueries(["comments"]);
        },

        onError: (error) => {
            toast.error(error?.response?.data || "Something went wrong");
        },
    });
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleSubmit = () => {

        mutate(formData);
    };


    return (
        <>
            {/* Open modal button */}
            <button
                onClick={() => setOpen(true)}>
                <Settings2 className=" text-blue-300 cursor-pointer hover:text-blue-400" size={20} />

            </button >

            {/* Modal */}
            {
                open && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
                        <div className="w-full max-w-md rounded-xl bg-[#171717] p-6 text-white shadow-lg">

                            <h2 className="mb-4 text-xl font-semibold">Edit Post</h2>

                            {/* Title */}
                            <input
                                name="content"
                                value={formData.content}
                                onChange={handleChange}
                                placeholder="Title"
                                className="mb-3 w-full rounded border border-neutral-700 bg-neutral-800 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />



                            {/* Actions */}
                            <div className="flex justify-end gap-3">
                                {isError && <span className="text-red-500 text-sm">{error?.message || "Failed to edit comment"}</span>}

                                <button
                                    onClick={() => setOpen(false)}
                                    className="rounded bg-neutral-700 px-4 py-2 hover:bg-neutral-600"
                                >
                                    Cancel
                                </button>

                                <button
                                    onClick={handleSubmit}
                                    disabled={isPending}
                                    className="rounded bg-green-600 px-4 py-2 hover:bg-green-700 disabled:opacity-50"
                                >
                                    {isPending ? "Saving..." : "Save"}
                                </button>
                            </div>

                        </div>
                    </div>
                )
            }
        </>
    )
}

export default EditMyComment