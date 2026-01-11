
import { Link, useNavigate } from "react-router-dom";
import EditPost from "./EditPost";
import { formatDate } from "../util/formatingCreatedAt";
import DeletePost from "./DeletePost";







const MyPost = ({ postData }) => {





    return (
        <div className=' mb-8'>
            <div className="flex justify-start items-center gap-2  text-gray-light text-xs">
                <img
                    src="/images/user.jpg"   // or dynamic user avatar
                    alt="User avatar"
                    className="w-8 h-8 rounded-full object-cover"
                />  
                <p className=''>@{postData?.ownerUsername}</p>
                <span className=' '>{formatDate(postData?.createdAt)}</span>
            </div>
            <div className="pt-2 flex border-gray-light/30 border-b
  hover:border-gray-light
  transition-colors duration-300
     cursor-pointer  flex-col ">
                <Link className=" pb-4"
                    to={`/post/${postData?._id}`}>
                    <h1 className='w-full text-title font-bold whitespace-normal break-all'>{postData?.title}</h1>
                    <p className='text-base text-cream'>{postData?.desc}</p>
                </Link>
                <div className="flex pb-4  justify-end items-center gap-4 bg-admber-50">
                    <EditPost postData={postData} />

                    <DeletePost postId={postData?._id} />

                </div>
            </div>

        </div>
    )
}

export default MyPost