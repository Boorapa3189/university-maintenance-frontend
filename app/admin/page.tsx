"use client";
import { useEffect, useState } from "react";

export default function AdminPage() {

    const [list, setList] = useState<any[]>([]);

    const load = async () => {
        const token = localStorage.getItem("token");

        const res = await fetch(
            `${process.env.NEXT_PUBLIC_API}/maintenance`,
            { headers: { Authorization: "Bearer " + token } }
        );

        const data = await res.json();
        setList(data);
    };

    const updateStatus = async (id: string, status: string) => {
        const token = localStorage.getItem("token");

        await fetch(
            `${process.env.NEXT_PUBLIC_API}/maintenance/${id}`,
            {
                method: "PATCH",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: "Bearer " + token
                },
                body: JSON.stringify({ status })
            }
        );

        load();
    };

    useEffect(() => { load(); }, []);

    return (
        <div className="p-10">
            <h1 className="text-2xl font-bold mb-5">📋 Maintenance List</h1>

            {list.map(item => (
                <div key={item._id} className="bg-white p-4 mb-3 shadow rounded">

                    <p><b>{item.title}</b></p>
                    <p>{item.description}</p>
                    <p>Status: {item.status}</p>

                    <select
                        onChange={(e) =>
                            updateStatus(item._id, e.target.value)
                        }
                        className="border p-2 mt-2"
                        value={item.status}
                    >
                        <option>pending</option>
                        <option>in-progress</option>
                        <option>done</option>
                    </select>

                </div>
            ))}
        </div>
    );
}