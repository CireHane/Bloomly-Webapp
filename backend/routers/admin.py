from typing import Literal

from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel

from supadb import admin_db, get_admin

router = APIRouter()

ORDER_STATUSES = ["pending", "packaging", "shipped", "delivery", "arrival", "cancelled"]


class ProductIn(BaseModel):
    product_name: str
    price: float
    # 0 bunga, 1 uang, 2 hamper
    category: Literal[0, 1, 2]
    product_image: str | None = None
    description: str | None = None
    stock_qty: int = 0
    status: str = "out_of_stock"
    popularity: int = 0


class ProductEdit(BaseModel):
    product_name: str | None = None
    price: float | None = None
    category: Literal[0, 1, 2] | None = None
    product_image: str | None = None
    description: str | None = None
    stock_qty: int | None = None
    status: str | None = None
    popularity: int | None = None


class OrderStatus(BaseModel):
    status: str


@router.get("/admin/products")
def all_products(user=Depends(get_admin)):
    # admin sees every product, hidden ones too
    return admin_db.table("products").select("*").order("popularity", desc=True).execute().data


@router.post("/products")
def add_product(body: ProductIn, user=Depends(get_admin)):
    # admin adds a new product
    return (
        admin_db.table("products")
        .insert(body.model_dump())
        .select("*")
        .single()
        .execute()
        .data
    )


@router.put("/products/{product_id}")
def edit_product(product_id: str, body: ProductEdit, user=Depends(get_admin)):
    # admin edits a product, only the fields the request sends
    updates = {k: v for k, v in body.model_dump().items() if v is not None}

    if not updates:
        raise HTTPException(status_code=400, detail="Nothing to update")

    result = (
        admin_db.table("products")
        .update(updates)
        .eq("product_id", product_id)
        .select("*")
        .execute()
        .data
    )
    if not result:
        raise HTTPException(status_code=404, detail="Product not found")

    return result[0]


@router.delete("/products/{product_id}")
def delete_product(product_id: str, user=Depends(get_admin)):
    # admin removes a product
    result = (
        admin_db.table("products")
        .delete()
        .eq("product_id", product_id)
        .select("product_id")
        .execute()
        .data
    )
    if not result:
        raise HTTPException(status_code=404, detail="Product not found")

    return {"deleted": product_id}


@router.put("/orders/{order_id}/status")
def update_order_status(order_id: str, body: OrderStatus, user=Depends(get_admin)):
    # admin moves an order along
    if body.status not in ORDER_STATUSES:
        raise HTTPException(status_code=400, detail=f"Status must be one of: {', '.join(ORDER_STATUSES)}")

    result = (
        admin_db.table("orders")
        .update({"order_status": body.status})
        .eq("order_id", order_id)
        .select("*")
        .execute()
        .data
    )
    if not result:
        raise HTTPException(status_code=404, detail="Order not found")

    return result[0]
