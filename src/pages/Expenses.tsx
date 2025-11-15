import { useState } from "react";
import { useNavigate } from "react-router-dom"
import MemberForm from "../components/MemberForm";

function Expenses() {
    const [showForm, setShowForm] = useState(false);
    const toggleForm = () => setShowForm(prev => !prev);

    const navigate = useNavigate();
    function contribution() {
        navigate("/contribution");
    }
    function getsummary() {
        navigate("/summary");
    }
    const members = ["ayush", "tanishq", "pranjal"]

    return (
        <div className='h-[600px] bg-green-600 flex flex-col items-center'>
            <div className='p-5 flex justify-center text-white text-4xl'>
                <p className=''>Trip Expenses</p>
            </div>
            <div className='flex flex-col gap-4 justify-center p-7 w-[500px] '>
                <button onClick={toggleForm} className="text-gray-900 border rounded-lg p-2 hover:bg-blue-400 focus:outline-none hover:ring-2 hover:ring-blue-500">Click here to add a new group member</button>
                {showForm && <MemberForm />}
            </div>
            <div className='mt-5'>
                <div>
                    <p className="text-center text-white text-lg">Existing group members</p>

                </div>
                <div>
                    <ul className=' flex flex-col gap-4 p-4 m-auto w-[750px]'>
                        {
                            members.map((t) => (
                                <li onClick={contribution} className=' flex items-center gap-5 p-3 bg-white rounded-lg shadow-md hover:scale-105 hover:cursor-pointer transition-all duration-300'>
                                    <p>{t}</p>
                                </li>
                            ))
                        }
                    </ul>
                </div>
            </div>
            <div className="flex justify-center items-center ">
                <button onClick={getsummary} className="border rounded-lg hover:scale-110 p-3 bg-red-300">Get Summary</button>
            </div>
        </div>
    )
}

export default Expenses