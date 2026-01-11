import { useQuery } from '@tanstack/react-query';
import React, { useEffect } from 'react'
import { Link, useOutletContext, useParams } from 'react-router-dom';
import api from '../util/Api';
import MyPost from './MyPost';
import ShowError from './ShowError';
import MyComment from './MyComment';








const fetchComments = async (username) => {

    const {data} = await api.get('/comments/user/' + username);
    const orderdArray = [...data?.data]?.reverse() ?? [];

    return orderdArray;
};

const MyComments = () => {





    const { username } = useParams();

    // @ts-ignore
    const { setCommentsCount } = useOutletContext() || {};

    const { data, isLoading, isError, error } = useQuery({
        queryKey: ['comments', username],
        queryFn: () => fetchComments(username),
        retry: false,
    });
    useEffect(() => {
        setCommentsCount(data?.length ?? 0);
    }, [data]);

    if (isLoading) return <p>Loading...</p>;
    if (isError) return <ShowError message={error?.message} />
    return (
        <>
            {(data?.length != 0) ?


                <div className=" space-y-4  ">
                    {
                        data?.map((comment, index) => {
                            return (<div className=' relative ' key={index} >

                                <div className=" flex justify-center items-start flex-col ">
                                    <Link to={`/post/${comment?.postId}`} className="flex justify-center items-center flex-col ">
                                        <div className=" text-sm  px-3 py-1  border border-gray-100/50 ">post</div>
                                        <div className="text-xs">/</div>
                                    </Link>
                                </div>

                                <MyComment comment={comment} />
                            </div>
                            )
                        })

                    }
                </div>
                : <h1 className=' text-red-500'> No comments found!</h1>


            }
        </>
    )
}

export default MyComments