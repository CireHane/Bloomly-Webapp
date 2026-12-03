'use client'

import Footer from "@/components/footer";
import NavigationBar from "@/components/navigationBar";
import { useSearchParams } from "next/navigation";
import { useState } from "react";

export default function Admin(){
    
    const [showTable, setShowTable] = useState<String>("products")

    function onSwitchTable(table:String){
        setShowTable(table)
    }

    return(
        <div>
            <NavigationBar/>
        
            <main className="flex min-h-150 w-full bg-linear-to-r from-tertiary/13 via-tertiary/11 to-tertiary/13">
                <div className="w-1/9 flex flex-col bg-primary-500 pt-20">
                    <ul className="text-body text-white font-lg text-right">
                        <a onClick={(_) => onSwitchTable("products")}><li className="py-3 px-7 hover:bg-primary-600 hover:cursor-pointer">Products</li></a>
                        <a onClick={(_) => onSwitchTable("orders")}><li className="py-3 px-7 hover:bg-primary-600 hover:cursor-pointer">Orders</li></a>
                        <a onClick={(_) => onSwitchTable("payments")}><li className="py-3 px-7 hover:bg-primary-600 hover:cursor-pointer">Payments</li></a>
                    </ul>
                </div>
                <div className="pt-20 px-20 overflow-x-auto">
                    <h1 className="mb-5 font-headline text-3xl tracking-tight text-primary-900 font-bold">
                        {showTable}
                    </h1>
                    <table className="table-fixed text-body text-left bg-white rounded-lg">
                        <thead className="">
                            <tr>
                                <th className="py-2 px-2 min-w-30">ID</th>
                                <th className="py-2 px-2 min-w-30">name</th>
                                <th className="py-2 px-2 min-w-30">Image</th>
                                <th className="py-2 px-2 min-w-30">price</th>
                                <th className="py-2 px-2 min-w-30">description</th>
                                <th className="py-2 px-2 min-w-30">stock</th>
                                <th className="py-2 px-2 min-w-30">status</th>
                                <th className="py-2 px-2 min-w-30">popularity</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td className="py-2 px-2 min-w-30">Product-ID</td>
                                <td className="py-2 px-2 min-w-30">Product-name</td>
                                <td className="py-2 px-2 min-w-30">Product-Image</td>
                                <td className="py-2 px-2 min-w-30">Product-price</td>
                                <td className="py-2 px-2 min-w-30">Product-description</td>
                                <td className="py-2 px-2 min-w-30">Product-stock</td>
                                <td className="py-2 px-2 min-w-30">Product-status</td>
                                <td className="py-2 px-2 min-w-30">Product-popularity</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </main>

            <Footer/>
        </div>
    )
}