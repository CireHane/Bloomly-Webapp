"use client"

import NavigationBar from "@/components/navigationBar"
import Footer from "@/components/footer"
import { use, useEffect, useState } from "react"
import { useSearchParams } from "next/navigation";
import { numToRupiah } from "@/lib/utils";


interface Products{
    product_id : String;
    product_name : string;
    product_image : string;
    price : number;
    description : string;
    stock_qty : number;
    status : string;
    popularity : number;
    rating : number;
    rating_amount : number;
}

export default function product(){
    
    const searchParams = useSearchParams()

    const [amount, setAmount] = useState(1)
    const [maxAmount, setMaxAmount] = useState(1) 
    const [product, setProduct] = useState<Products>()

    useEffect(()=>{
        fetch(`http://localhost:8000/products/${searchParams.get("id")}`)
        .then((res)=>res.json())
        .then((res)=>{
            if(res){
                setProduct(res[0])
                setMaxAmount(res[0].stock_qty)
            }

        })
    },[])

    function changeAmount(adds: boolean){
        if(adds && amount<maxAmount)
            setAmount(amount+1)
        else if(!adds && amount > 0)
            setAmount(amount-1)
    }

    return(
        <div>
            <NavigationBar/>

            <main className="flex pt-25 pb-10 w-full bg-linear-to-r from-tertiary/13 via-tertiary/11 to-tertiary/13 ">
                <div className="flex w-1/2 m-5 justify-center items-center">
                    <img className="rounded-2xl object-contain " src={product?.product_image ?? "https://placehold.co/500"}></img>
                </div>
                <div className="w-1/2 m-5 px-6 py-10 flex flex-col rounded-2xl bg-white drop-shadow-md justify-between">
                    <div className="flex flex-col">
                        <p className="mt-2 font-body tracking-tight text-md text-primary-700">KOLEKSI SIGNITURE</p>
                        <h1 className="my-3 font-headline text-3xl tracking-tight text-primary-900 font-semibold">{product?.product_name}</h1>
                        <h1 className="my-2 font-headline text-2xl tracking-tight text-secondary-800 font-semibold">{numToRupiah(product?.price ?? 0)}</h1>

                        <p className="mt-2 font-body tracking-tight text-sm text-primary-900/60">{product?.description}</p>

                        <div className="mx-3">
                            <p className="my-2 font-body text-md text-primary-900">Jumlah - Tersedia ({product?.stock_qty})</p>
                            <div className="inline-flex rounded-2xl -space-x-px bg-tertiary">
                                <button type="button" className="px-4 py-2 font-body text-lg rounded-l-2xl hover:bg-black/20 hover:cursor-pointer" onClick={(_) => changeAmount(false)}>
                                    -
                                </button>
                                <span className="px-4 py-2 font-body text-lg">{amount}</span>
                                <button type="button" className="px-4 py-2 font-body text-lg rounded-r-2xl hover:bg-black/20 hover:cursor-pointer" onClick={(_) => changeAmount(true)}>
                                    +
                                </button>
                            </div>
                        </div>
                    </div>
                    <button type="button" className="w-full mt-15 py-3 font-body text-lg rounded-3xl bg-primary-800 text-white hover:bg-primary-900 hover:text-white-200 hover:cursor-pointer">
                        Tambah ke Keranjang
                    </button>
                </div>
            </main>

            <Footer/>
        </div>
    )
}