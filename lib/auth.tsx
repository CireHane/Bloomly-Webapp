"use server"

import { redirect } from "next/navigation";
import { cookies } from "next/headers"

export async function getProfile(){
    const cookieStore = await cookies()
    
    const profile = cookieStore.get("user_token")
    if(profile){
        const httpOption = {
            method: "GET",
            headers: { 
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${profile.value}`
            }
        }
        const respond = await fetch(`http://localhost:8000/profile`, httpOption)
        if(!respond.ok)
            redirect("/login")
        else{
            const result = await respond.json()
            return(result)
        }

    }
    
    // console.log(httpOption)
    else
        redirect("/login")
}

export async function loginUser(initialState:any, formData : FormData) {
    const cookieStore = await cookies()

    const httpOption = {
        method: "POST",
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            email : formData.get("email"),
            password : formData.get("password")
        })
    }
    // console.log(httpOption)
    const respond = await fetch(`http://localhost:8000/dev/login`, httpOption)

    if(respond.ok){
        const result = await respond.json()
        cookieStore.set("user_token", result.token)
        redirect("/home")
    }
    else
        return { message : "Password atau Email salah"}
}

export async function logoutUser() {
    const cookieStore = await cookies()
    
    cookieStore.delete("user_token")
    redirect("/home")
}