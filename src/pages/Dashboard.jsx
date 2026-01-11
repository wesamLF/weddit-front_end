import { useLogin } from '../context/LoginContext';
import { useNavigate, useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { Outlet } from 'react-router-dom'
import MyBanner from '../components/MyBanner';





const Home = () => {

    const { loginInfo } = useLogin();
    const [postsCount, setPostsCount] = useState(0);
    const [commentsCount, setCommentsCount] = useState(0);
    const navigate = useNavigate();
    useEffect(() => {
        if (!loginInfo?.username) {
            navigate("/login", { replace: true });
        }
    }, []);


    return (



        <div className='space-y-12 relative pb-24'>
            <div className=" sticky top-0 z-20">
                <MyBanner username={loginInfo?.username ?? "user"} postsCount={postsCount} commentsCount={commentsCount} />
            </div>
            <Outlet context={{
          setPostsCount,
          setCommentsCount,
        }}/>

        </div>





    )
}

export default Home