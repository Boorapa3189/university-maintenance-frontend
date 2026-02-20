"use client";

import { useEffect, useState } from "react";
import {
    BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer
} from "recharts";

type Stats = {
    total: number;
    pending: number;
    inProgress: number;
    done: number;
};

export default function Dashboard() {

    const [stats, setStats] = useState<Stats | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const loadData = async () => {
        try {
            const token = localStorage.getItem("token");

            if (!token) {
                alert("กรุณา Login ก่อน");
                window.location.href = "/";
                return;
            }

            const res = await fetch(
                `${process.env.NEXT_PUBLIC_API}/maintenance/stats`,
                { headers: { Authorization: "Bearer " + token } }
            );

            if (res.status === 401 || res.status === 403) {
                alert("ไม่มีสิทธิ์ หรือ session หมดอายุ");
                localStorage.removeItem("token");
                window.location.href = "/";
                return;
            }

            const data = await res.json();
            setStats(data);
            setLoading(false);

        } catch {
            setError("เชื่อมต่อ server ไม่ได้");
        }
    };

    useEffect(() => {
        loadData();
        const timer = setInterval(loadData, 30000);
        return () => clearInterval(timer);
    }, []);

    if (loading)
        return <div className="p-10 text-xl">Loading...</div>;

    if (error)
        return <div className="p-10 text-red-500">{error}</div>;

    // ✅ สร้าง chartData หลังมี stats
    const chartData = [
        { name: "Pending", value: stats?.pending || 0 },
        { name: "In Progress", value: stats?.inProgress || 0 },
        { name: "Done", value: stats?.done || 0 },
    ];

    return (
        <div className="p-10 bg-green-50 min-h-screen">

            <div className="flex justify-between mb-6">
                <h1 className="text-3xl font-bold">
                    📊 MJU Maintenance Dashboard
                </h1>

                <button
                    className="bg-red-500 text-white px-4 py-2 rounded"
                    onClick={() => {
                        localStorage.removeItem("token");
                        window.location.href = "/";
                    }}
                >
                    Logout
                </button>
            </div>

            {/* Card */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-10">
                <Card title="Pending" value={stats?.pending} />
                <Card title="In Progress" value={stats?.inProgress} />
                <Card title="Done" value={stats?.done} />
                <Card title="Total" value={stats?.total} />
            </div>

            {/* Graph */}
            <div className="bg-white p-6 rounded-2xl shadow">
                <h2 className="text-xl font-bold mb-4">
                    📈 Repair Status Graph
                </h2>

                <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={chartData}>
                        <XAxis dataKey="name" />
                        <YAxis />
                        <Tooltip />
                        <Bar dataKey="value" />
                    </BarChart>
                </ResponsiveContainer>
            </div>

        </div>
    );
}

function Card({ title, value }: { title: string, value?: number }) {
    return (
        <div className="bg-white shadow-lg p-6 rounded-2xl text-center">
            <p className="text-gray-500">{title}</p>
            <p className="text-3xl font-bold text-green-700">
                {value ?? 0}
            </p>
        </div>
    );
}