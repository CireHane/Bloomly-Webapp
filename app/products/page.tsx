'use client'

import Footer from "@/components/footer";
import NavigationBar from "@/components/navigationBar";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faStar, faMagnifyingGlass } from '@fortawesome/free-solid-svg-icons';
import { Suspense, useEffect, useState } from "react";
import { getRating, numToRupiah } from "@/lib/utils";
import { useParams, useSearchParams } from "next/navigation";
import Form from "next/form";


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

const fakeProducts : Products[] = [
    {product_id : "1", product_name : "Buquet Buket", product_image : "https://placehold.co/500", price : 10000, description:"1234", stock_qty:12, status:"available", popularity:999,  rating : 500, rating_amount : 100 },
    {product_id : "2", product_name : "Buket Mawar", product_image : "https://placehold.co/500",  price : 150000, description:"1234", stock_qty:12, status:"available", popularity:999, rating : 500, rating_amount : 100 },
    {product_id : "3", product_name : "Buket Ribuan", product_image : "https://placehold.co/500",  price : 200000,description:"1234", stock_qty:12, status:"available", popularity:999, rating : 500, rating_amount : 100 },
    {product_id : "4", product_name : "Hamper Snack 1", product_image : "https://placehold.co/500",  price : 50000, description:"1234", stock_qty:12, status:"available", popularity:999, rating : 0, rating_amount : 0 },
    {product_id : "5", product_name : "Hamper Gift 3", product_image : "https://placehold.co/500",  price : 10000000, description:"1234", stock_qty:12, status:"available", popularity:999, rating : 333, rating_amount : 100 },
    {product_id : "6", product_name : "Bucket of Flower", product_image : "https://placehold.co/500", price : 23333, description:"1234", stock_qty:12, status:"available", popularity:999, rating : 426, rating_amount : 100 },
]


export default function products(){
    
    
    const searchParams = useSearchParams()

    const [products, setProducts] = useState<Products[]>([])
    const [searchBar, setSearchBar] = useState<string>("")
    const [searchText, setSearchText] = useState<string>(() => searchParams.get("search") ?? "")
    const [searchCategory, setSearchCategory] = useState<string>(() => searchParams.get("category") ?? "")
    const [searchPromo, setSearchPromo] = useState<boolean>(searchParams.get("promo")=='true')
    const [isOpen, setIsOpen ] = useState(false);
    const [searchOrder, setSearchOrder] = useState(() => searchParams.get("order") ?? "default")
    const [buttonText, setButtonText] = useState("Urutan")
    
    const options = [
        {id : 1,sort : "default", text : "Terbaru"}, 
        {id : 2,sort : "popularity", text : "Terpopuler"}, 
        {id : 3,sort : "price",text : "Termurah"}
    ]

    useEffect(()=>{
        if(searchCategory!="" && searchOrder!="" && searchText!="" && searchPromo!=false)
            return
        else{
            fetch('http://localhost:8000/products')
            .then((res)=>res.json())
            .then((res)=>{
                console.log(res.items)
                setProducts(res.items)
            })
        }
    },[])

    useEffect(()=>{
        var param = 'products?'

        if(searchText!=""){
            param = param + `&search=${searchText}`
        }
        
        switch (searchCategory){
            case "bunga":
                param = param + "&category=0"
                break
            case "uang":
                param = param + "&category=1"
                break
            case "hamper":
                param = param + "&category=2"
                break
            default:
                break
        }
        
        switch (searchOrder){
            case "popularity":
                param = param + "&sort=1"
                break
            case "price":
                param = param + "&sort=2"
                break
            default:
                break
        }

        fetch(`http://localhost:8000/${param}`)
        .then((res)=>res.json())
        .then((res)=>{
            console.log(res.items)
            setProducts(res.items)
        })
    },[searchCategory, searchOrder, searchText])




    function handleSearch(){
        // searchParams.set("search", searchBar)
        setSearchText(searchBar)
    }

    function handleCategory(option:string){
        setSearchCategory(option)
    }
        
    const toggleOrderDropdown = () => {
        setIsOpen(!isOpen);
    };

    const handleOrderSelect = (option:string, text:string) => {
        setSearchOrder(option);
        if(option=="default")
            setButtonText(`Urutan`)
        else
            setButtonText(`Urutan: ${text}`)
        setIsOpen(false);
    };

    function togglePromo(){
        setSearchPromo(!searchPromo)
    }    

    return(
        <div>
            <NavigationBar/>

            <main className="flex flex-col justify-center pt-20 pb-10 w-full bg-linear-to-r from-tertiary/13 via-tertiary/11 to-tertiary/13">
                <div className="mx-8 my-5 p-8 flex flex-col rounded-2xl bg-primary-200">
                    <h2 className="my-3 font-body font-medium text-xs tracking-wider text-primary-600">KOLEKSI BLOOMLY</h2>
                    <div className="flex justify-between items-center">
                        <h1 className="font-headline font-semibold text-3xl">
                            {searchText==""? ("Katalog Produk"):(`Searching: ${searchText}`)}
                        </h1>
                        <div className="w-1/3 bg-white rounded-full p-1 flex text-primary-600">
                            <Form action={handleSearch} className="flex w-full">
                                <button type="submit" className="p-1 mx-1 rounded-full hover:bg-black/10">
                                    <FontAwesomeIcon icon={faMagnifyingGlass} />
                                </button>
                                <input 
                                    className="w-full focus:outline-none" placeholder="Cari buket mawar, hamper ulang tahun..." type="text" 
                                    value={searchBar}
                                    onChange={(e)=>{setSearchBar(e.target.value)}}
                                    />
                            </Form>
                        </div>
                    </div>
                </div>

                {/* Filters */}
                <div className="mx-8 mt-4 mb-8 flex justify-between items-center">
                    {/* Category Filters */}
                    <div className="flex">

                        <label htmlFor="category_1" className="pr-2">
                            <input id="category_1" type="radio" name="category" className="peer hidden" checked={searchCategory==""} onChange={()=>{handleCategory("")}}/>
                            <span className="px-5 py-3 rounded-full font-body font-semibold text-lg transition-colors hover:bg-black/10 peer-checked:bg-primary-600 peer-checked:text-white hover:peer-checked:bg-primary-700">Semua</span>
                        </label>
                        <label htmlFor="category_2" className="pr-2">
                            <input id="category_2" type="radio" name="category" className="peer hidden"checked={searchCategory=="bunga"} onChange={()=>{handleCategory("bunga")}}/>
                            <span className="px-5 py-3 rounded-full font-body font-semibold text-lg transition-colors hover:bg-black/10 peer-checked:bg-primary-600 peer-checked:text-white hover:peer-checked:bg-primary-700">Buket Bunga</span>
                        </label>
                        <label htmlFor="category_3" className="pr-2">
                            <input id="category_3" type="radio" name="category" className="peer hidden" checked={searchCategory=="uang"} onChange={()=>{handleCategory("uang")}}/>
                            <span className="px-5 py-3 rounded-full font-body font-semibold text-lg transition-colors hover:bg-black/10 peer-checked:bg-primary-600 peer-checked:text-white hover:peer-checked:bg-primary-700">Buket Uang</span>
                        </label>
                        <label htmlFor="category_4" className="pr-2">
                            <input id="category_4" type="radio" name="category" className="peer hidden" checked={searchCategory=="hamper"} onChange={()=>{handleCategory("hamper")}}/>
                            <span className="px-5 py-3 rounded-full font-body font-semibold text-lg transition-colors hover:bg-black/10 peer-checked:bg-primary-600 peer-checked:text-white hover:peer-checked:bg-primary-700">Hampers</span>
                        </label>
                    </div>

                    {/* Filters Filter */}
                    <div className="flex">
                        {/* Filter Filter */}
                        <button className={"mr-4 px-8 py-3 rounded-full drop-shadow-lg font-body font-semibold transition-colors " + (searchPromo? "bg-primary-600 text-white hover:bg-primary-700" : "bg-white text-black hover:bg-white-200")} type="button" onClick={togglePromo}>
                            {searchPromo? "Filter: Promo":"Filter"}
                        </button>
                        {/* Order Filter */}
                        {/* <FilterDropdown /> */}
                        <div>
                            <button className={"mr-4 px-8 py-3 rounded-full drop-shadow-lg font-body font-semibold transition-colors " + (searchOrder!="default"? "bg-primary-600 text-white hover:bg-primary-700" : "bg-white text-black hover:bg-white-200")} type="button" onClick={toggleOrderDropdown}>
                                {buttonText}
                            </button>
                            {isOpen && (
                                <div className="absolute overflow-auto z-10 h-fit bg-white rounded-lg">
                                    <ul className="">
                                        {options.map((item) => (
                                            <li key={item.id} className="font-body">
                                                <button className="px-5 py-4 text-start hover:bg-white-300 w-full" onClick={()=>handleOrderSelect(item.sort, item.text)}>{item.text}</button>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                <div className="min-h-30">
                    <div className="col-span-4 px-8 grid grid-cols-5 gap-5">
                        {/* Item Card */}
                        {
                            products.map((items, i)=>(
                            <a href={"/product?id=" + items.product_id} key={i} className="col flex flex-col rounded-2xl bg-white transition hover:scale-102 overflow-hidden">
                                <img className="w-full" src={items.product_image ?? "https://placehold.co/500"} />
                                <div className="mx-5 my-5 flex flex-col">
                                    <h2 className="font-body font-semibold text-black">{items.product_name}</h2>
                                    <h2 className="mb-1 font-body font-bold text-md text-primary-700">{numToRupiah(items.price)}</h2>
                                    <span className="text-yellow-500 flex items-center">
                                        <FontAwesomeIcon icon={faStar} />
                                        <p className="pl-1 font-semibold">{items.rating}</p>
                                    </span>
                                </div>
                            </a>
                        ))}
                    </div>
                </div>
            </main>

            <Footer/>
        </div>
    )
}