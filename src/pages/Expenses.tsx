import { useState, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import MemberForm from "../components/MemberForm";
import { getTrips, saveTrips } from "../utils/storage";

function Expenses() {
    const [showForm, setShowForm] = useState(false);
    const toggleForm = () => setShowForm(prev => !prev);
    const [members, setMembers] = useState<any[]>([]);
    const [trips, setTrips] = useState<any[]>(getTrips());
    
    const [searchParams] = useSearchParams();
    const tripId = searchParams.get("tripId");

    useEffect(() => {
        const trip = trips.find((t:any)=>t.id===tripId);
        if (trip) setMembers(trip.members);
    }, [tripId, trips]);

    const saveMembers = (updatedMembers: any[]) => {
        setMembers(updatedMembers);
        const updatedTrips = trips.map((t:any) => t.id === tripId ? {...t, members: updatedMembers} : t);
        setTrips(updatedTrips);
        saveTrips(updatedTrips);
    }

    const removeMember = (name: string) => {
        saveMembers(members.filter(m=>m.name !== name));
    }

    const navigate = useNavigate();
    const goContribution = (memberName:string) => navigate(`/contribution?tripId=${tripId}&member=${memberName}`);
    const goSummary = () => navigate(`/summary?tripId=${tripId}`);

    return (
        <div className='h-[600px] bg-green-600 flex flex-col items-center'>
            <div className='p-5 flex justify-center text-white text-4xl'>Trip Expenses</div>
            <div className='flex flex-col gap-4 justify-center p-7 w-[500px]'>
                <button onClick={toggleForm} className="text-gray-900 border rounded-lg p-2 hover:bg-blue-400">Add Group Member</button>
                {showForm && <MemberForm members={members} saveMembers={saveMembers} />}
            </div>

            <ul className='flex flex-col gap-4 p-4 m-auto w-[750px]'>
                {members.map((m:any) => (
                    <li key={m.name} className='flex justify-between items-center bg-white p-3 rounded-lg shadow-md'>
                        <span onClick={()=>goContribution(m.name)} className='cursor-pointer'>{m.name}</span>
                        <button onClick={()=>removeMember(m.name)} className='bg-red-400 p-1 rounded'>Remove</button>
                    </li>
                ))}
            </ul>

            <button onClick={goSummary} className="border rounded-lg hover:scale-110 p-3 bg-red-300 mt-4">Get Summary</button>
        </div>
    )
}
export default Expenses;
