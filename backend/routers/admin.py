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


@router.get("/admin/stats")
def stats(user=Depends(get_admin)):
    # numbers for the admin statistic page, worked out from orders, payments and products
    orders = admin_db.table("orders").select("products, order_status").execute().data
    payments = admin_db.table("payments").select("payment_amount").eq("payment_status", "paid").execute().data
    products = admin_db.table("products").select("product_id, product_name, stock_qty, status").execute().data

    # how many orders are in each status
    per_status = {s: 0 for s in ORDER_STATUSES}
    for o in orders:
        per_status[o["order_status"]] = per_status.get(o["order_status"], 0) + 1

    # how many of each product were sold, cancelled orders do not count
    sold = {}
    for o in orders:
        if o["order_status"] == "cancelled":
            continue
        for item in o["products"] or []:
            sold[item["product_id"]] = sold.get(item["product_id"], 0) + item["qty"]

    names = {p["product_id"]: p["product_name"] for p in products}
    best = sorted(sold.items(), key=lambda x: x[1], reverse=True)[:5]

    return {
        "total_orders": len(orders),
        "total_revenue": sum(p["payment_amount"] for p in payments),
        "orders_per_status": per_status,
        "best_sellers": [
            {"product_id": pid, "product_name": names.get(pid, "Deleted product"), "sold": qty}
            for pid, qty in best
        ],
        "low_stock": [p for p in products if p["stock_qty"] <= 5],
    }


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
