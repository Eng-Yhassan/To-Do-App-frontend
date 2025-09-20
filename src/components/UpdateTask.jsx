import React, { useEffect, useState } from "react";
import axios from "axios"
import { useNavigate, useParams } from "react-router-dom";
const UpdateTask = () => {
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");

    const navigate = useNavigate()

    const paramas = useParams()

    const handleReadSingleTask = () => {
        axios.get(`http://localhost:2000/readSingle/task/${paramas.id}`).then((res) => {
            setTitle(res.data.title)
            setDescription(res.data.description)
        })
    }

    useEffect(() => {
        handleReadSingleTask()
    }, [])

    const handleSubmit = (e) => {
        e.preventDefault();
        axios.put(`http://localhost:2000/update/task/${paramas.id}`, {
            title,
            description
        }).then(() => {
            alert("Updated Task")
            navigate("/")
        })
    };

    return (
        <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded-xl shadow-md">
            <h2 className="text-2xl font-bold mb-4 text-center">Add New Task</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label className="block text-sm font-medium mb-1">Title</label>
                    <input
                        type="text"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
                        placeholder="Enter task title"
                        required
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium mb-1">Description</label>
                    <textarea
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
                        placeholder="Enter task description"
                        required
                    />
                </div>
                <button
                    type="submit"
                    className="w-full bg-blue-500 text-white py-2 px-4 rounded-md hover:bg-blue-600 transition"
                >
                    Update Task
                </button>
            </form>
        </div>
    );
};

export default UpdateTask;
