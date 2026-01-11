import { useQuery } from '@tanstack/react-query';
import { Link, useParams } from 'react-router-dom';
import api from '../util/Api';
import { formatDate } from '../util/formatingCreatedAt';

import Comments from '../components/Comments';
import ShowError from '../components/ShowError';


const getPostById = async (postId) => {
  const { data } = await api.get(`/post/${postId}`);
  return data;
};





const PostPage = ({ }) => {

  const { postId } = useParams();

  const { data: post, isLoading, isError, error } = useQuery({
    queryKey: ["post", postId],
    queryFn: () => getPostById(postId),
    retry: false,
  });

  

    if (isLoading) return <div>Loading...</div>;
    if (isError) return <ShowError message="Could not load the post"/>

  return (

    <div className="  py-6">

      <div className="min-h-65 border-b border-gray pb-16 mb-6">
        <div className="flex items-center gap-2 text-sm ">
          <div className="w-8 h-8 bg-white rounded-full" />
          <Link
            to={`/user/${post?.data?.ownerUsername}/posts`}
            className="font-medium"
          >
            @{post?.data?.ownerUsername}
          </Link>
          <span>•{formatDate(post?.data?.createdAt)}
          </span>
        </div>

        <h1 className="text-2xl font-bold mt-3 wrap-break-word">
          {post?.data?.title} 
        </h1>

        <p className="mt-2 text-base text-cream whitespace-pre-wrap">
          {post?.data?.desc} 
         
        </p>
      </div>
    <Comments postId={postId}/>
      
    </div>

  )
}

export default PostPage