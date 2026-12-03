from fastapi import APIRouter, HTTPException
from supadb import db

router = APIRouter()

# category words the frontend sends, and the number saved in the database
CATEGORIES = {"bunga": 0, "uang": 1, "hamper": 2}


@router.get("/products")
def list_products(search: str = "", category: str = ""):
    # all products except hidden ones, best selling first, filter by name or category
    query = db.table("products").select("*").neq("status", "unavailable").order("popularity", desc=True)

    if search:
        query = query.ilike("product_name", f"%{search}%")

    if category:
        if category not in CATEGORIES:
            raise HTTPException(status_code=400, detail=f"Category must be one of: {', '.join(CATEGORIES)}")
        query = query.eq("category", CATEGORIES[category])

    return query.execute().data


@router.get("/products/{product_id}")
def get_product(product_id: str):
    # one product, empty list if it is hidden
    return db.table("products").select("*").eq("product_id", product_id).neq("status", "unavailable").execute().data
