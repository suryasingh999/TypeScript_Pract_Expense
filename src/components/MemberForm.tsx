import { useState } from "react";
interface FormData{
    name:string;
    amount:number;
}

function MemberForm() {
    const [formData, setFormData] = useState<FormData>({
        name: "", amount: 0
    });
    function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    }
    function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        alert("Details Submitted!");
    }
    return (
        <div><div className="bg-white">
            <form className="flex flex-col" onSubmit={handleSubmit}>
                <div className="flex gap-9 border">
                    <label htmlFor="name">Name</label>
                    <input id="name" type="text" name="name" value={formData.name} onChange={handleChange} required />
                </div>
                <div className="flex gap-9 border">
                    <label htmlFor="amount">Amount</label>
                    <input id="amount" type="number" name="amount" value={formData.amount} onChange={handleChange} required />
                </div>
                <button className="border p-1 rounded-lg hover:cursor-pointer hover:scale-105" type="submit">Submit</button>
            </form>
        </div></div>
    )
}

export default MemberForm