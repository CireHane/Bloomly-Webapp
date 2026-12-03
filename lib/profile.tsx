"use server"

import { redirect } from "next/navigation";
import { cookies } from "next/headers"

export async function updateProfile(username: string = "", phone: string = "", address: string = "") {
    const cookieStore = await cookies()

    var httpBody = {}
    if(username != "")
        httpBody["username"] = username
    if(phone != "")
        httpBody["phone"] = phone
    if(address != "")
        httpBody["address"] = address

    // console.log(JSON.stringify(httpBody))
    // console.log({body : httpBody})

    const profile = cookieStore.get("user_token")
    if(profile){
        const httpOption = {
            method: "PUT",
            headers: { 
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${profile.value}`
            },
            body : JSON.stringify(httpBody)
        }

        await fetch(`http://localhost:8000/profile`, httpOption).then(res => res.json())
        redirect("/profile")
    }
    else
        redirect("/login")
}