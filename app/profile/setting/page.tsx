'use client'

import Footer from "@/components/footer";
import NavigationBar from "@/components/navigationBar";
import { getProfile } from "@/lib/auth";
import { updateProfile } from "@/lib/profile";
import { useEffect, useState } from "react";


interface Profile{
    user_id: String;
    email: String;
    username: String;
    phone: String;
    address: String;
    role: String;
}

export default function Page(){
    // const fakeAddress = "Lorem ipsum dolor sit amet consectetur adipisicing elit. Eum molestiae libero sunt eius, ad eaque. Atque iusto molestias obcaecati blanditiis."
    const [username, setUsername] = useState<string>("")
    const [phone, setPhone] = useState<string>("")

    const [profile, setProfile] = useState<Profile>();
    
        useEffect(()=>{
            getProfile()
                .then(it => {
                    setProfile(it)
                    setUsername(it.username)
                    setPhone(it.phone)
                })
        },[])

    return(
        <div>
            <NavigationBar />

            <main className="pt-25 pb-10 px-20 w-full bg-linear-to-r from-tertiary/13 via-tertiary/11 to-tertiary/13">
                <div className="my-10 h-100 grid grid-cols-3 gap-5">
                    <div className="col-span-1 flex justify-end items-center">
                        <h1 className="font-headline font-semibold text-4xl text-end">
                            Edit <br />
                            Profile
                        </h1>
                    </div>
                    <div className="col-span-2 col flex flex-col p-5 bg-white rounded-2xl justify-center">
                        {/* Address Cards */}
                        <div className="p-8 my-4 bg-primary-200 flex justify-between items-center rounded-2xl">
                            <div className="flex flex-col w-full">
                                <h2 className="mr-4 font-body font-semibold">Username</h2>
                                <input 
                                    className="my-3 p-3 bg-white text-black font-body w-full" 
                                    value={username} 
                                    onChange={(e)=>{setUsername(e.target.value)}} />
                                <h2 className="mr-4 font-body font-semibold">Nomor Telepon</h2>
                                <input 
                                    className="my-3 p-3 bg-white text-black font-body w-full" 
                                    value={phone} 
                                    onChange={(e)=>{setPhone(e.target.value)}} />
                            </div>
                        </div>
                        <button 
                            className="px-3 py-2 w-full font-body font-medium text-md text-center rounded-3xl bg-primary-400 text-black transition-colors hover:bg-primary-700 hover:text-tertiary-100" 
                            onClick={()=>updateProfile(username, phone, "")}>
                            Ubah
                        </button>
                    </div>
                </div>
            </main>

            <Footer/>
        </div>
    )
}