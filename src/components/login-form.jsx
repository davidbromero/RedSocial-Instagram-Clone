"use client"

import { supabase } from "../utils/supabase.js";
import { useState } from "react";

export default function LoginForm() {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')

    const login = async (e) => {
        e.preventDefault()
        const { data, error } = await supabase.auth.signInWithPassword({
            email,
            password,
        })

        console.log(data)
        if (error) {
            console.error(error)
        } else {
            alert("Tolis")
        }
    }

    return (
        <form
            onSubmit={login}
            className="flex flex-col items-center justify-center px-5 py-2 rounded-lg gap-3"
        >
            <input
                type="email"
                placeholder="Ingresa tu email"
                required
                onChange={(e) => setEmail(e.target.value)}
                className="border p-2 rounded w-72"
            />

            <input
                type="password"
                placeholder="Ingresa tu contraseña"
                required
                onChange={(e) => setPassword(e.target.value)}
                className="border p-2 rounded w-72"
            />

            <button className="bg-blue-500 text-white px-4 py-2 rounded w-72  hover:bg-blue-600 transition">
                Login
            </button>
        </form>
    )
}