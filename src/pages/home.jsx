import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
const Home = () => {
    const [task, setTask] = useState([]);

    const handlereadTask = () => {
        axios.get("http://localhost:2000/read/task").then((res) => {
            setTask(res.data)
        })
    }

    useEffect(() => {
        handlereadTask()
    }, [])

    const handleDelete = (id) => {
        axios.delete(`http://localhost:2000/delete/task/${id}`).then(() => {
            alert("deleted")
            handlereadTask()
        })
    }


    return (
        <div className="min-h-screen bg-gray-100 p-8">
            <h1 className="text-3xl font-bold mb-6 text-center text-slate-900">My Tasks</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {
                    task.map((item, index) => {
                        return (
                            <div key={index} className="flex justify-between bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition transform hover:-translate-y-1">
                                <div className='flex flex-col gap-2'>
                                    <h2 className="text-xl font-semibold mb-2 text-gray-800">{item.title}</h2>
                                    <p className="text-gray-600">{item.description}</p>
                                </div>
                                <div className='flex flex-col gap-2'>
                                    <Link to={`/updateTask/${item._id}`}>
                                        <i className='fa-solid fa-edit text-2xl text-green-700'></i>
                                    </Link>
                                    <i onClick={() => handleDelete(item._id)} className='fa-solid fa-trash text-2xl text-red-700'></i>
                                </div>
                            </div>
                        )
                    })
                }


            </div>
        </div>
    );
};

export default Home;
