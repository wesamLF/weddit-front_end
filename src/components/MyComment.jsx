import { Link } from 'react-router-dom'
import DeleteComment from './DeleteComment'
import EditMyComment from './EditMyComment'

const MyComment = ({ comment }) => {
  
  return (
    <div

      className="border border-orange rounded-md p-4 bg-d-dark"
    >
      <div className="flex items-center gap-2 mb-2 text-sm">
        <div className="w-6 h-6 bg-white rounded-full" />
        <Link
          to={`/user/${comment?.ownerUsername}/posts`}
          className="font-medium text-orange"
        >
          @{comment?.ownerUsername}
        </Link>
      </div>

      <p className="text-base  wrap-break-word">
        {comment.content}
      </p>
      <div className="flex justify-end items-center gap-4">
        <EditMyComment commentId={comment._id} />
        <DeleteComment commentId={comment._id} />
   
      </div>
    </div>
  )
}

export default MyComment