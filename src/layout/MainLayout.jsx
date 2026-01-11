import Nav from '../components/Nav'
import Sider from '../components/Sider'
import { Outlet } from 'react-router-dom'





const MainLayout = () => {
    return (
        <section className='h-screen flex flex-col  text-light max-w-[1250px] mx-auto px-4'>
            <Nav />
            <main className=' flex flex-col md:flex-row min-h-[75vh] md:min-h-[90vh] '>
                <Sider />



                <div className=" flex-1 flex items-center flex-col  mt-4 md:mt-12   overflow-x-hidden   relative" >
                    <div className="w-full max-w-content-container overflow-y-scroll scrollbar-hide overflow-x-hidden px-4 ">
                        <Outlet />
                    </div>

                </div>

            </main>

        </section>
    )
}

export default MainLayout