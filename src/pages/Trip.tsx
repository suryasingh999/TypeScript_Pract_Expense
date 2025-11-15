import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { v4 as uuid } from 'uuid';
import type { Trip as TripType } from '../types';
import { getTrips, saveTrips } from '../utils/storage';

function Trip() {
    const navigate = useNavigate();
    const [trips, setTrips] = useState<TripType[]>(getTrips());
    const [newTrip, setNewTrip] = useState("");

    const addTrip = () => {
        if (!newTrip) return;
        const updatedTrips = [...trips, { id: uuid(), name: newTrip, members: [] }];
        setTrips(updatedTrips);
        saveTrips(updatedTrips);
        setNewTrip("");
    };

    const removeTrip = (id: string) => {
        const updatedTrips = trips.filter(t => t.id !== id);
        setTrips(updatedTrips);
        saveTrips(updatedTrips);
    };

    const openTrip = (id: string) => navigate(`/expenses?tripId=${id}`);

    return (
        <div className='h-[600px] bg-green-600'>
            <div className='p-5 flex justify-center text-white text-4xl'>Trip Details</div>
            <div className='flex gap-4 justify-center p-7'>
                <input
                    className='w-[800px] px-2 py-2 placeholder-gray-400 rounded-lg border'
                    type="text"
                    value={newTrip}
                    placeholder="Track new trip's expense"
                    onChange={(e) => setNewTrip(e.target.value)}
                />
                <button onClick={addTrip} className='border rounded-lg p-2'>Add</button>
            </div>
            <ul className='flex flex-col gap-4 p-4 m-auto w-[750px]'>
                {trips.map(t => (
                    <li key={t.id} className='flex justify-between items-center bg-white p-3 rounded-lg shadow-md'>
                        <span onClick={() => openTrip(t.id)} className='cursor-pointer'>{t.name}</span>
                        <button onClick={() => removeTrip(t.id)} className='bg-red-400 p-1 rounded'>Delete</button>
                    </li>
                ))}
            </ul>
        </div>
    )
}
export default Trip;
