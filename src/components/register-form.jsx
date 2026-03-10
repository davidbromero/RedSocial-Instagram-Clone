"use client"

import toast from "react-hot-toast"
import { supabase } from "../utils/supabase.js"
import { useState } from "react"
import { useRouter } from "next/navigation.js"

export default function RegisterForm() {

    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const router = useRouter()

    const registrar = async (e) => {
        e.preventDefault()

        if(email == ''){
            toast.error("Debes llenar este campo")
            return
        }
        try {
            let { data, error } = await supabase.auth.signUp({
                email,
                password,
            })
            
            if(error){
                throw error
            }

            console.log(data)
            toast.success("¡Usuario registrado exitosamente!")
            router.push("/auth/login")
            
        } catch (error) {
            toast.error("Ocurrió un error al registrarte", error)
            console.error(error)
        }
    }

    return (
        <form
            onSubmit={registrar}
            className="flex flex-col items-center justify-center px-5 py-4 rounded-lg gap-3"
        >
            <input
                type="email"
                placeholder="Ingresa tu email"
                onChange={(e) => setEmail(e.target.value)}
                className="border p-2 rounded w-80"
            />

            <input
                type="password"
                placeholder="Ingresa tu contraseña"
                onChange={(e) => setPassword(e.target.value)}
                className="border p-2 rounded w-80"
            />

            <button className="bg-blue-500 text-white px-4 py-2 rounded w-80 hover:bg-blue-600 transition">
                Registrame
            </button>
        </form>
    )
}