import { useLogin } from '../context/LoginContext';
import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import api from '../util/Api';
import { useMutation } from '@tanstack/react-query';
import toast from 'react-hot-toast';



const createPostHandler = async (data) => {

    const res = await api.post("/createpost", data);
    return res.data; // token, user info, etc.
};







const CreatePostPage = () => {
    const { loginInfo } = useLogin();
    const navigate = useNavigate();
    const [formData, setFormData] = useState({ title: "", desc: "" });

    useEffect(() => {
        if (!loginInfo?.username) {
            navigate("/login", { replace: true });
        }
    }, []);

    const { mutate, isPending, isError, error } = useMutation({
        mutationFn: createPostHandler,

        onSuccess: (data) => {
            toast.success("Post created successfully");

            navigate(`/${loginInfo?.username}/dashboard/posts`)


        },

        onError: (error) => {
            //@ts-ignore
            toast.error(error?.response?.data || "Something went wrong");

        },
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };
    const handleSubmit = (e) => {
        e.preventDefault();
        mutate(formData)

    }

    return (
        <div className="md:px-24">
            <div className="w-full p-8 space-y-6 bg-gray-dark rounded-2xl shadow-xl border border-gray-100/5">
                <h2 className="text-2xl font-bold text-center ">Create Post</h2>


                <form className="space-y-5" onSubmit={handleSubmit}>
                    <div>

                        <label
                            htmlFor="username"
                            className="block text-sm font-medium text-gray-300"
                        >
                            Title
                        </label>
                        <input
                            type="text"
                            name="title"
                            id="title"
                            value={formData.title}
                            onChange={handleChange}
                            className="w-full mt-1 px-3 py-2 bg-gray-dark  border border-gray-700 rounded-lg focus:ring-2 focus:ring-gray-500 focus:outline-none"
                            placeholder="Enter a title"
                        />
                    </div>

                    <div>
                        <label htmlFor="desc" className="block text-sm font-medium text-gray-300">
                            Description
                        </label>
                        <textarea
                            name="desc"
                            id="desc"
                            value={formData.desc}
                            onChange={handleChange}
                            className="w-full mt-1 px-3 py-2 overflow-hidden bg-gray-dark  border border-gray-600 rounded-lg focus:ring-2 focus:ring-gray-500 focus:outline-none"
                            placeholder="Enter a description "
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={isPending}
                        className="w-full py-2 mt-2 font-semibold  flex items-center justify-center gap-2 text-white bg-gray-600 rounded-lg hover:bg-gray-500 transition"
                    >
                        {isPending && (
                            <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        )}
                        {isPending ? "Creating Post..." : "Post"}
                    </button>
                    {isError ? <p className='text-red-500'>
                        Error somthing went wrong, please try to logout and login.</p> : <></>}

                </form>



            </div>
        </div>
    )
}

export default CreatePostPage