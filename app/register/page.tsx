import Footer from "@/components/footer";
import RegisterHeader from "@/components/registerHeader";


export default function register(){
    return(
        <div>
            <RegisterHeader/>
            
            <main className="flex justify-center h-200 pt-25 pb-10 w-full bg-linear-to-r from-tertiary/13 via-tertiary/11 to-tertiary/13">
                <div className="w-1/3 p-5 flex flex-col justify center">
                    <h2 className="mb-4 font-body text-3xl text-center font-semibold">Buat Akun Baru</h2>

                    <p className="ml-2 mb-1 font-body text-xs text-primary-900/60 font-semibold">Nama:</p>
                    <input className="mb-4 px-3 py-2 rounded-xl w-full focus:outline-none bg-white" placeholder="cnth. John Doe" type="text" />

                    <p className="ml-2 mb-1 font-body text-xs text-primary-900/60 font-semibold">Email:</p>
                    <input className="mb-4 px-3 py-2 rounded-xl w-full focus:outline-none bg-white" placeholder="cnth. John.Doe@example.com" type="text" />

                    <p className="ml-2 mb-1 font-body text-xs text-primary-900/60 font-semibold">No. Telepon</p>
                    <input className="mb-4 px-3 py-2 rounded-xl w-full focus:outline-none bg-white" placeholder="cnth. +62812345678" type="text" />
                    
                    <p className="ml-2 mb-1 font-body text-xs text-primary-900/60 font-semibold">Password:</p>
                    <input className="mb-4 px-3 py-2 rounded-xl w-full focus:outline-none bg-white" placeholder="Password" type="text" />

                    <p className="ml-2 mb-1 font-body text-xs text-primary-900/60 font-semibold">Konfirmasi Password:</p>
                    <input className="mb-4 px-3 py-2 rounded-xl w-full focus:outline-none bg-white" placeholder="Password Sama" type="text" />

                    <button type="button" className="col mb-10 px-5 py-2 rounded-xl bg-primary text-tertiary-100 transition-colors hover:bg-primary-900 hover:text-tertiary-200">
                        Login
                    </button>

                    <p className="ml-2 mb-1 font-body text-sm text-primary-900/60 font-semibold text-center">Get Someone Special Somthing Special</p>
                    <p className="ml-2 mb-1 font-body text-sm text-primary-900/60 font-semibold text-center">Memiliki akun? <a href="/login" className="text-primary-900/80 transition-colors hover:text-primary-900">Login</a> sekarang</p>
                </div>
            </main>

            <Footer/>
        </div>
    )
}