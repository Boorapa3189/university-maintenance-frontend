"use client";
import { useState } from "react";

export default function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    async function handleLogin() {
        try {
            const res = await fetch("http://localhost:3001/auth/login", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email, password }),
            });

            const data = await res.json();

            if (res.ok && data.access_token) {
                localStorage.setItem("token", data.access_token);
                alert("Login success");
                window.location.href = "/dashboard";
            } else {
                alert(data.message || "Login failed");
            }

        } catch (err) {
            alert("Server error");
        }
    }

    return (
        <div className="flex items-center justify-center h-screen bg-green-50">
            <div className="bg-white p-8 rounded-xl shadow w-80">
                <h1 className="text-2xl font-bold mb-5 text-center">
                    MJU Maintenance Login
                </h1>

                <input
                    className="border p-2 w-full mb-3"
                    placeholder="Email"
                    onChange={(e) => setEmail(e.target.value)}
                />

                <input
                    className="border p-2 w-full mb-3"
                    type="password"
                    placeholder="Password"
                    onChange={(e) => setPassword(e.target.value)}
                />

                <button
                    className="bg-green-600 text-white w-full py-2 rounded"
                    onClick={handleLogin}
                >
                    Login
                </button>
            </div>
        </div>
    );
}
