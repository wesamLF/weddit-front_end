
// @ts-ignore
import './App.css'
import { Route, Routes } from 'react-router-dom'
import MainLayout from './layout/MainLayout'
import Login from './pages/Login'
import Home from './pages/Home'
import Singin from './pages/Singin'
import Dashboard from './pages/Dashboard'

import UserPosts from './pages/UserPosts'
import CreatePostPage from './pages/CreatePostPage'
import PostPage from './pages/PostPage'
import { Toaster } from 'react-hot-toast'
import MyPosts from './components/MyPosts'
import MyComments from './components/MyComments'
import Trending from './pages/Trending'
import NotFoundPage from './pages/NotFoundPage'

function App() {

  return (
    <>
      <Toaster position="bottom-right" toastOptions={{
        duration: 2000,
        style: {
          background: "#1f1e1e",
          color: "#F9FAFB",
          borderRadius: "8px",

          padding: "16px 24px",
          fontSize: "18px",
        },
        success: {
          iconTheme: {
            primary: "#22c55e", // green-500
            secondary: "#022c22",
          },
        },
        error: {
          iconTheme: {
            primary: "#ef4444", // red-500
            secondary: "#450a0a",
          },
        },
      }} />

      <Routes>

        <Route path="/" element={<MainLayout />}>
        <Route index path="/home" element={<Home />} />

          <Route path="/trending" element={<Trending />} />
          <Route path="/new" element={<Trending />} />


          <Route path="/:username/dashboard" element={<Dashboard />}>
            <Route path="posts" element={<MyPosts />} />
            <Route path="comments" element={<MyComments />} />
          </Route>

          <Route path="/:username/comments" element={<Dashboard />} />
          <Route path="/:username/posts" element={<UserPosts />} />
          <Route path="post/:postId" element={<PostPage />} />
          <Route path="/:username/createpost" element={<CreatePostPage />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Singin />} />



        <Route path="*" element={<NotFoundPage />} />
        </Route>

      </Routes>
    </>
  )
}

export default App
