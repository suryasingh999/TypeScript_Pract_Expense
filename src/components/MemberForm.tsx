import { useState } from "react";
import type { Member } from "../types";

interface Props {
    members: Member[];
    saveMembers: (members: Member[]) => void;
}

function MemberForm({ members, saveMembers }: Props) {
    const [formData, setFormData] = useState({
        name: "",
        travel: 0,
        food: 0,
        hotel: 0,
        activities: 0,
        sightseeing: 0
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: Number(value) || value }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const total = formData.travel + formData.food + formData.hotel + formData.activities + formData.sightseeing;
        saveMembers([...members, { ...formData, total, expenses: { ...formData } }]);
        setFormData({ name: "", travel: 0, food: 0, hotel: 0, activities: 0, sightseeing: 0 });
    };

    return (
        <form className="flex flex-col gap-2" onSubmit={handleSubmit}>
            <input name="name" value={formData.name} onChange={handleChange} placeholder="Name" required />
            <input name="travel" type="number" value={formData.travel} onChange={handleChange} placeholder="Travel" required />
            <input name="food" type="number" value={formData.food} onChange={handleChange} placeholder="Food" required />
            <input name="hotel" type="number" value={formData.hotel} onChange={handleChange} placeholder="Hotel" required />
            <input name="activities" type="number" value={formData.activities} onChange={handleChange} placeholder="Activities" required />
            <input name="sightseeing" type="number" value={formData.sightseeing} onChange={handleChange} placeholder="Sightseeing" required />
            <button type="submit" className="border p-1 rounded-lg">Add Member</button>
        </form>
    );
}

export default MemberForm;
