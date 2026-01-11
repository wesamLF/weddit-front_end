import { Link } from "react-router-dom"
import { formatDate } from "../util/formatingCreatedAt"

const Post = ({ postData }) => {




    return (

        <div className=''>
            <div className="flex justify-start items-center gap-2 text-gray-light text-xs">
                <img
                    src="/images/user.jpg"   // or dynamic user avatar
                    alt="User avatar"
                    className="w-8 h-8 rounded-full object-cover"
                />                <Link
                    to={`/${postData?.ownerUsername}/posts`}
                    className='cursor-pointer hover:text-orange '>@{postData?.ownerUsername}</Link>
                <span className=' text-gray'>{formatDate(postData?.createdAt)}</span>
            </div>
            <Link to={`/post/${postData?._id}`} className="flex pt-4 border-b border-grays-light pb-12 mb-8 cursor-pointer
             border-gray-light/30
  hover:border-gray-light
  transition-colors duration-300">
                <div>

                    <h1 className='w-full text-title font-bold whitespace-normal break-all'>{postData.title} </h1>
                    <p className='text-base text-cream'>{postData?.desc} stData?.de stData?.destData?.destData?.de stData?.destData?.destData?.de stData?.de</p>
                </div>
            </Link>
        </div >
    )
}

export default Post