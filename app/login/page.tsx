"use client"

import Footer from "@/components/footer";
import LoginHeader from "@/components/loginHeader";
import { loginUser } from "@/lib/auth";
import Form from "next/form";
import { useActionState } from "react";


const initialState = {message : ""}

export default function login(){
    
    const [state, formAction, pending] = useActionState(loginUser, initialState)
    
    return(
        <div>
            <LoginHeader/>
            
            <main className="flex justify-center min-h-150 pt-35 pb-10 w-full bg-linear-to-r from-tertiary/13 via-tertiary/11 to-tertiary/13">
                <div className="w-1/3 p-5 flex flex-col justify center">
                    <h2 className="mb-4 font-body text-3xl text-center font-semibold">Masuk akun</h2>

                    <Form action={formAction}>
                        <label htmlFor="email" className="ml-2 mb-1 font-body text-xs text-primary-900/60 font-semibold">Email:</label>
                        <input name="email" className="mb-4 px-3 py-2 rounded-xl w-full focus:outline-none bg-white" placeholder="cnth. JohnDoe@gmail.com" type="text" required/>
                        
                        <label htmlFor="password" className="ml-2 mb-1 font-body text-xs text-primary-900/60 font-semibold">Password:</label>
                        <input name="password" className="mb-4 px-3 py-2 rounded-xl w-full focus:outline-none bg-white" placeholder="Password" type="password" required/>
                        <p className="pt-3 pb-5 font-body text-red-900 text-xs" >{state?.message}</p>
                        <button type="submit" className="col mb-10 px-5 py-2 w-full rounded-xl bg-primary text-tertiary-100 transition-colors hover:bg-primary-900 hover:text-tertiary-200 disabled:bg-primary-900/60 disabled:text-tertiary-100" disabled={pending}>
                            Login
                        </button>
                    </Form>

                    <p className="ml-2 mb-1 font-body text-sm text-primary-900/60 font-semibold text-center">Get Someone Special Somthing Special</p>
                    <p className="ml-2 mb-1 font-body text-sm text-primary-900/60 font-semibold text-center">Belum ada akun? <a href="/register" className="text-primary-900/80 transition-colors hover:text-primary-900">Register</a> sekarang</p>
                </div>
            </main>

            <Footer/>
        </div>
    )
}