import { useQuery } from '@tanstack/react-query';
import React, { useEffect } from 'react'
import { useOutletContext, useParams } from 'react-router-dom';
import api from '../util/Api';
import MyPost from './MyPost';
import ShowError from './ShowError';






const fetchPosts = async (username) => {

    const {data} = await api.get('/user/' + username + "/posts");
    const orderdArray = [...data]?.reverse() ?? [];

    return orderdArray;
};


const MyPosts = () => {


    const { username } = useParams();

    // @ts-ignore
    const { setPostsCount } = useOutletContext() || {};

    const { data, isLoading, isError, error } = useQuery({
        queryKey: ['posts', username],
        queryFn: () => fetchPosts(username),
        retry: false,
    });
    useEffect(() => {
        setPostsCount(data?.length ?? 0);
    }, [data]);

    if (isLoading) return <p>Loading...</p>;
    if (isError) return <ShowError message={error?.message} />



    return (
        <>
            {(data?.length != 0) ?


                <div className="">
                    {
                        data?.map((post, index) => {
                            return (
                                <MyPost key={index} postData={post} />
                            )
                        })

                    }
                </div>
                : <h1 className=' text-red-500'> No posts found!</h1>


            }
        </>
    )
}

export default MyPosts