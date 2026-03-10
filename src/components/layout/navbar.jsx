"use client"

import { useRouter } from "next/navigation"
import { supabase } from "@/utils/supabase"

export default function Navbar ({user}) {
    const router = useRouter()
    const logout = async () => {
        await supabase.auth.signOut()
        router.push("/auth/login")
    }

    return(
        <div className="flex justify-between items-center p-4 border-b">
            
            <h1 className="text-2xl font-bold">
                Red social
            </h1>
            
            <div className="flex gap-4 items-center">
                <p className="text-sm">
                    {user?.email}
                </p>

                <button onClick={logout} className="br-red-500 text-white px-3 py-1 rounded">
                    Cerrar Sesion
                </button>

            </div>

        </div>
    )
}