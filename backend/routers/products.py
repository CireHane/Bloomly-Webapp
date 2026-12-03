from fastapi import APIRouter, HTTPException
from supadb import db

router = APIRouter()

# category words the frontend sends, and the number saved in the database
CATEGORIES = {"bunga": 0, "uang": 1, "hamper": 2}


@router.get("/products")
def list_products(search: str = "", limit : int = -1, category: int = -1, sort: int = -1):
    # all products, best selling first, or search by name
    query = db.table("products").neq("status", "unavailable").select("*")

    if search:
        query = query.ilike("product_name", f"%{search}%")

    if limit > 0:
        query = query.limit(limit)

    if category >= 0:
        query = query.eq("category", category)

    if sort == 1:
        query = query.order("popularity", desc=True)
    elif sort == 2:
        query = query.order("price", desc=False)
    

    data = query.execute().data

    return {
        "total":len(data),
        "items":data
    }


@router.get("/products/{product_id}")
def get_product(product_id: str):
    # one product, empty list if it is hidden
    return db.table("products").select("*").eq("product_id", product_id).neq("status", "unavailable").execute().data
