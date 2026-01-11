import React from 'react'
import api from '../util/Api';
import { useLogin } from '../context/LoginContext';
import { useQuery } from '@tanstack/react-query';
import CreateComment from './CreateComment';
import MyComment from './MyComment';
import Comment from './Comment';

import ShowError from './ShowError';




const getCommentsByPostId = async (postId) => {
    const { data } = await api.get(`/comments/${postId}`);
    const orderdArray = [...data?.data]?.reverse() ?? [];
    return orderdArray;
};

const Comments = ({ postId }) => {


    const { loginInfo } = useLogin();

    const { data: comments, isLoading, isError, error } = useQuery({
        queryKey: ["comments", postId],
        queryFn: () => getCommentsByPostId(postId),
        retry: false,
    });
    


    if (isLoading) return <div>Loading...</div>;
    if (isError) return <ShowError message="Could not load the comments" />
    

    return (

        <div>
            <CreateComment postId={postId} />
            <div>
                <h2 className="text-lg font-semibold mb-4">
                    Comments ({comments?.length || 0})
                </h2>

                <div className="space-y-4">
                    {comments?.map((comment) => (
                        (loginInfo?.username == comment?.ownerUsername) ? <MyComment key={comment._id} comment={comment} />
                            : <Comment key={comment._id} comment={comment} />


                    ))}

                    {comments?.length === 0 && (
                        <p className="text-gray text-sm">No comments yet.</p>
                    )}
                </div>
            </div>
        </div>
    )
}

export default Comments