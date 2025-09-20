import React from 'react'
import { Link } from 'react-router-dom'

const Header = () => {
    return (
        <div>
            <div className='bg-slate-900 w-full py-4 flex justify-between items-center px-2'>
                <Link to="/">
                    <h1 className='md:text-2xl sm:text-3xl text-[20px] font-bold text-white'>Task Manager App</h1>
                </Link>
                <Link to="/AddTask">
                    <button className='bg-white text-slate-900 px-14 py-2 rounded-[8px]'>Add Task</button>
                </Link>
            </div>
        </div>
    )
}

export default Header