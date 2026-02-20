"use client";
import { useState } from "react";

export default function ReportPage() {

    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [file, setFile] = useState<any>(null);

    const submit = async () => {
        const token = localStorage.getItem("token");

        const form = new FormData();
        form.append("title", title);
        form.append("description", description);
        if (file) form.append("file", file);

        await fetch(
            `${process.env.NEXT_PUBLIC_API}/maintenance/upload`,
            {
                method: "POST",
                headers: { Authorization: "Bearer " + token },
                body: form
            }
        );

        alert("แจ้งซ่อมเรียบร้อย");
    };

    return (
        <div className="p-10">
            <h1 className="text-2xl mb-5">🛠 แจ้งซ่อม</h1>

            <input
                placeholder="หัวข้อ"
                className="border p-2 mb-2 w-full"
                onChange={e => setTitle(e.target.value)}
            />

            <textarea
                placeholder="รายละเอียด"
                className="border p-2 mb-2 w-full"
                onChange={e => setDescription(e.target.value)}
            />

            <input
                type="file"
                onChange={e => setFile(e.target.files?.[0])}
            />

            <button
                onClick={submit}
                className="bg-green-600 text-white p-2 mt-3"
            >
                ส่งแจ้งซ่อม
            </button>
        </div>
    );
}