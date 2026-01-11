import { useQuery } from '@tanstack/react-query';
import MyPost from '../components/MyPost';
import Post from '../components/Post';
import ShowError from '../components/ShowError';
import { useLogin } from '../context/LoginContext';
import api from '../util/Api';



const fetchPosts = async () => {

    const { data } = await api.get('/posts');
    const orderdArray = [...data?.data]?.reverse() ?? [];

    return orderdArray;
};

const Trending = () => {

    const { loginInfo } = useLogin();
        const { data, isLoading, isError } = useQuery({
            queryKey: ['posts'],
            queryFn: fetchPosts,
            retry: false,
        });
    
    
        if (isLoading) return <div>Loading...</div>;
        if (isError) return <ShowError message="Could not load the posts" />
  return (
       <>
                <h2 className="text-lg font-semibold mb-4">
                    Posts ({data?.length || 0})
                </h2>
                
    
                {data?.map((post) => (
                    (loginInfo?.username == post?.ownerUsername) ? <MyPost key={post._id} postData={post} />
                        : <Post key={post._id} postData={post} />
    
    
                ))}
    
                {data?.length === 0 && (
                    <p className="text-gray text-sm">No Posts yet.</p>
                )}
    
            </>
  )
}

export default Trending