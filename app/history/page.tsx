'use client'

import Footer from "@/components/footer";
import NavigationBar from "@/components/navigationBar";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faReceipt } from '@fortawesome/free-solid-svg-icons';

export default function history(){
    return(
        <div>
            <NavigationBar/>

            <main className="flex flex-col justify-center pt-25 pb-10 px-15 w-full bg-linear-to-r from-tertiary/13 via-tertiary/11 to-tertiary/13">
                <div className="flex flex-col mb-5 gap-1">
                    <p className="font-body text-xs tracking-wider text-primary-900/80">LIHAT RIWAYAT PEMBELAJAAN MU</p>
                    <h1 className="font-headline text-3xl font-bold">Riwayat Belanja</h1>
                </div>
                
                <div className="flex flex-col">
                    {/* History Card */}
                    <div className="flex flex-col my-4">
                        <div className="py-4 px-10 flex rounded-t-3xl bg-white">
                            <span className="text-primary-800"><FontAwesomeIcon icon={faReceipt} /></span>
                            <h2 className="px-2 font-body text-primary-800 font-semibold">#WORDWORD</h2>
                        </div>
                        <div className="bg-tertiary-200 h-20"></div>
                        <div className="bg-primary-100 h-10 rounded-b-3xl">

                        </div>
                    </div>

                </div>

            </main>
            
            <Footer />
        </div>
    )
}