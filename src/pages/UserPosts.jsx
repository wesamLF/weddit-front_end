import React from 'react'
import { useParams } from 'react-router-dom';
import api from '../util/Api';
import { useQuery } from '@tanstack/react-query';
import Post from '../components/Post';
import UserTag from '../components/UserTag';
import ShowError from '../components/ShowError';
import Banner from '../components/Banner';


const fetchPosts = async (username) => {

    const res = await api.get('/user/' + username + "/posts");
    return res.data;
};
const UserPosts = () => {
    const { username } = useParams();

    const { data, isLoading, isError, error } = useQuery({
        queryKey: ['posts', username],
        queryFn: () => fetchPosts(username),
        retry: false,

    });

    if (isLoading) return <p>Loading...</p>;
    if (isError) return <ShowError message={error?.message} />



    return (

        <div className='space-y-12 relative'>
            <div className=" sticky top-0 z-20">
                <Banner username={username ?? "user"} postsCount={data?.length ?? 0} commentsCount={0}/>

            </div>
            {(data?.length != 0) ?

                data?.map((post, index) => {
                    return (
                        <Post key={index} postData={post} />
                    )
                })
                : <h1 className=' text-red-500'> No posts found!</h1>


            }

        </div>

    )
}

export default UserPosts