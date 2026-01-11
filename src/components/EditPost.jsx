// @ts-nocheck

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { Settings2 } from 'lucide-react'
import { useEffect, useState } from 'react';
import api from '../util/Api';
import toast from 'react-hot-toast';




const updatePost = async ({ postId, title, desc }) => {
  const res = await api.put(`/update/${postId}`, {
    title,
    desc,
  });
  return res.data;
};




const EditPost = ({ postData }) => {
  const [open, setOpen] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    desc: "",
  });

  const queryClient = useQueryClient();

  // Prefill form when modal opens
  useEffect(() => {
    if (open && postData) {
      setFormData({
        title: postData.title || "",
        desc: postData.desc || "",
      });
    }
  }, [open, postData]);

  const { mutate, isPending, isError, error } = useMutation({

    mutationFn: (payload) => updatePost(payload),

    onSuccess: () => {
      toast.success("Post has been updated successfully");
      setOpen(false);
      queryClient.invalidateQueries(["posts"]);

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
    mutate({
      postId: postData._id,
      title: formData.title,
      desc: formData.desc,
    });
  };

  return (
    <>
      {/* Open modal button */}
      <button
        onClick={() => setOpen(true)}>
        <Settings2 className=" text-blue-300 cursor-pointer hover:text-blue-400" size={20} />

      </button>

      {/* Modal */}
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <div className="w-full max-w-md rounded-xl bg-[#171717] p-6 text-white shadow-lg">

            <h2 className="mb-4 text-xl font-semibold">Edit Post</h2>

            {/* Title */}
            <input
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="Title"
              className="mb-3 w-full rounded border border-neutral-700 bg-neutral-800 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />

            {/* Description */}
            <textarea
              name="desc"
              value={formData.desc}
              onChange={handleChange}
              placeholder="Description"
              className="mb-4 h-32 w-full resize-none rounded border border-neutral-700 bg-neutral-800 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />

            {/* Actions */}
            <div className="flex justify-end gap-3">
              {isError && <span className="text-red-500 text-sm">{error?.message || "Failed to edit post"}</span>}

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
      )}
    </>
  );
};



export default EditPost