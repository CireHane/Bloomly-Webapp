'use client';

import NavigationBar from "@/components/navigationBar";
import Footer from "@/components/footer";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPhone, faLocationDot, faUserGear, faArrowRightFromBracket, faUserTie } from '@fortawesome/free-solid-svg-icons';

export default function profile(){
    return(
        <div>
            <NavigationBar />

                <main className="pt-25 px-20 w-full bg-linear-to-r from-tertiary/13 via-tertiary/11 to-tertiary/13">
                    <div className="flex gap-8">
                        <div className="flex flex-col w-4/10">
                            {/* Profile Card */}
                            <div className="flex flex-col p-8 bg-white rounded-2xl drop-shadow-md justify-center items-center">
                                <img className="rounded-full" src="https://placehold.co/500" width="100"/>
                                <p className="my-3 font-body font-medium text-xs tracking-wider text-primary-600">MEMBER BLOOMLY</p>
                                <h1 className="my-1 font-headline font-semibold text-3xl">John Doe</h1>
                                <p className="font-body font-medium text-3xs text-black/50">John.doe@email.com</p>
                                <div className="my-5 flex flex-col w-full p-5 bg-primary-200 rounded-lg">
                                    <div className="flex my-2">
                                        <span className="p-3 mr-3 h-11 w-11 grow-0 shrink-0 flex items-center justify-center rounded-full bg-white"><FontAwesomeIcon icon={faPhone} /></span>
                                        <span className="flex flex-col">
                                            <p className="font-body font-medium text-xs text-primary-900">No. Telepon</p>
                                            <p className="font-body font-medium">081234567</p>
                                        </span>
                                    </div>
                                    <div className="flex my-2">
                                        <span className="p-3 mr-3 h-11 w-11 grow-0 shrink-0 flex items-center justify-center rounded-full bg-white"><FontAwesomeIcon icon={faLocationDot} /></span>
                                        <span className="flex flex-col">
                                            <p className="font-body font-medium text-xs text-primary-900">Alamat</p>
                                            <p className="font-body font-medium">Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
                                        </span>
                                    </div>
                                </div>
                                <a href="#" className="w-full my-1 font-body font-medium text-md text-center py-3 rounded-full bg-primary-700 text-tertiary-100 transition-colors hover:bg-primary-700 hover:text-tertiary-200">
                                    <FontAwesomeIcon icon={faUserGear} /> Pengaturan Profile
                                </a>
                                <a href="/admin" className="w-full my-1 font-body font-medium text-md text-center py-3 rounded-full bg-green-100 text-primary-800 transition-colors hover:bg-green-900 hover:text-primary-100">
                                    <FontAwesomeIcon icon={faUserTie} /> Panel Admin 
                                </a>
                                <a href="/login" className="w-full my-1 font-body font-medium text-md text-center py-3 rounded-full bg-red-200 text-red-900 transition-colors hover:bg-red-900 hover:text-red-200">
                                    <FontAwesomeIcon icon={faArrowRightFromBracket} /> Logout
                                </a>
                            </div>
                        </div>

                        <div className="flex flex-col w-6/10">
                            {/* Location Card */}
                            <div className="p-8 flex flex-col bg-white rounded-2xl drop-shadow-md ">
                                
                                <div className="mb-3 flex justify-between items-center">
                                    <div className="flex flex-col" >
                                        <p className="my-1 font-body text-xs tracking-wider text-primary-600">BUKU ALAMAT</p>
                                        <h1 className="font-headline font-semibold text-3xl">Daftar Alamat Tersimpan</h1>
                                    </div>
                                    <a href="/profile/address" className="px-6 py-3 font-body font-medium text-md text-center py-3 rounded-full bg-primary-700 text-tertiary-100 transition-colors hover:bg-primary-700 hover:text-tertiary-200">
                                        + Edit Alamat
                                    </a>
                                </div>

                                <div className="p-8 my-4 bg-primary-200 flex justify-between items-center rounded-lg">
                                    <div className="flex flex-col ">
                                        <span className="flex items-center">
                                            <h2 className="mr-4 font-body font-semibold">Rumah</h2>
                                            <p className="px-3 py-2 rounded-full bg-primary-600 font-body text-xs text-white">Alamat Utama</p>
                                        </span>
                                        <p className="my-3 font-body text-sm font-primary-700">Lorem ipsum dolor sit amet consectetur adipisicing elit. Eum molestiae libero sunt eius, ad eaque. Atque iusto molestias obcaecati blanditiis. </p>
                                    </div>
                                </div>

                            </div>
                        </div>
                    </div>
                </main>
                
            <Footer />
        </div>
    )
}