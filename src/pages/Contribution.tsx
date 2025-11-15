import { Pie } from "react-chartjs-2";
import { Chart as chartjs, ArcElement, Tooltip, Legend } from "chart.js";
import ChartDataLabels from "chartjs-plugin-datalabels";
import { useSearchParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { getTrips } from "../utils/storage";

chartjs.register(ArcElement, Tooltip, Legend, ChartDataLabels);

function Contribution() {
    const [searchParams] = useSearchParams();
    const tripId = searchParams.get("tripId");
    const memberName = searchParams.get("member");
    const [member, setMember] = useState<any>(null);

    useEffect(() => {
        const trips = getTrips();
        const trip = trips.find((t:any)=>t.id===tripId);
        if(trip){
            const m = trip.members.find((x:any)=>x.name===memberName);
            setMember(m);
        }
    }, [tripId, memberName]);

    if(!member) return <div>Loading...</div>;

    const expData = {
        labels:["Travel","Food","Hotel","Activities","Sightseeing"],
        datasets:[{data:[member.expenses.travel, member.expenses.food, member.expenses.hotel, member.expenses.activities, member.expenses.sightseeing], backgroundColor:["#0088FE","#00C49F","#FFBB28","#FF8042","#AA336A"]}]
    };

    return (
        <div className="bg-green-600 p-4">
            <h2 className="text-white text-2xl text-center">{member.name}'s Contribution</h2>
            <div className="w-[400px] h-[400px] bg-white p-2 m-auto">
                <Pie data={expData} options={{plugins:{legend:{position:"bottom"},datalabels:{color:"#fff"}}}}/>
            </div>
            {/* Future: calculate settlements here */}
        </div>
    )
}

export default Contribution;
