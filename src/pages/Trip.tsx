import React from 'react'
import { useNavigate } from 'react-router-dom'
function Trip() {
    // interface Expense{
    //     description:string;
    //     amount:number;
    //     paidBy:string;
    // }
    // interface Trip{
    //     id:number;
    //     name:string;
    //     members:string[];
    //     expenses:Expense[];
    // }
    const navigate = useNavigate();
    function expenses() {
        navigate("/expenses");
    }
    const trips = ["Trip to Manali", "Trip to Kashmir", "Trip to Jammu", "Trip to Tehri", "Trip to Goa"]
    return (
        <div className='h-[600px] bg-green-600'>
            <div className='p-5 flex justify-center text-white text-4xl'>
                <p className=''>Trip Details</p>
            </div>
            <div className='flex gap-4 justify-center p-7'>
                <input className='w-[800px] px-2 py-2 placeholder-gray-400 rounded-lg border border-gray-300 bg-gray-800 text-white focus:outline-none focus:ring-2 focus:ring-blue-500' type="text" placeholder="Track new trip's expense" />
                <button className='border rounded-lg p-2 hover:bg-blue-400 focus:outline-none hover:ring-2 hover:ring-blue-500'>Add</button>
            </div>
            <div className='mt-5'>
                <div>
                    <p className='text-center text-lg'>Previous trip details</p>
                </div>
                <div>
                    <ul className='flex flex-col gap-4 p-4 m-auto w-[750px]'>
                        {
                            trips.map((t) => (
                                <li onClick={expenses} className=' flex items-center gap-5 p-3 bg-white rounded-lg shadow-md hover:scale-105 hover:cursor-pointer transition-all duration-300'>
                                    <p>{t}</p>
                                </li>
                            ))
                        }
                    </ul>
                </div>
            </div>
        </div>
    )
}

export default Trip