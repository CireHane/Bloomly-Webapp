from datetime import datetime, timezone

from fastapi import APIRouter, Depends, HTTPException
from supadb import admin_db, get_user

router = APIRouter()


@router.post("/orders")
def checkout(user=Depends(get_user)):
    # read my cart
    profile = (
        admin_db.table("user_profile")
        .select("shopping_cart, delivery_address")
        .eq("user_id", user.id)
        .single()
        .execute()
        .data
    )

    cart = profile["shopping_cart"] or []
    if not cart:
        raise HTTPException(status_code=400, detail="Cart is empty")

    # check every product: exists, available, enough stock
    total = 0
    for entry in cart:
        found = (
            admin_db.table("products")
            .select("product_name, price, stock_qty, status")
            .eq("product_id", entry["product_id"])
            .execute()
            .data
        )
        if not found:
            raise HTTPException(status_code=400, detail=f"Product no longer exists: {entry['product_id']}")
        product = found[0]
        if product["status"] != "available":
            raise HTTPException(status_code=400, detail=f"Sold out: {product['product_name']}")
        if product["stock_qty"] < entry["qty"]:
            raise HTTPException(
                status_code=400,
                detail=f"Not enough stock for {product['product_name']} ({product['stock_qty']} left)",
            )
        # the price comes from the database, never from the frontend
        total += product["price"] * entry["qty"]

    # everything is fine, make the order
    order = (
        admin_db.table("orders")
        .insert({
            "user_id": user.id,
            "products": cart,
            "total_price": total,
            "delivery_address": profile["delivery_address"],
            "order_status": "pending",
        })
        .select("*")
        .single()
        .execute()
        .data
    )

    # cut the stock
    for entry in cart:
        product = (
            admin_db.table("products")
            .select("stock_qty")
            .eq("product_id", entry["product_id"])
            .single()
            .execute()
            .data
        )
        admin_db.table("products").update(
            {"stock_qty": product["stock_qty"] - entry["qty"]}
        ).eq("product_id", entry["product_id"]).execute()

    # empty my cart
    admin_db.table("user_profile").update(
        {"shopping_cart": []}
    ).eq("user_id", user.id).execute()

    return order


@router.get("/orders")
def my_orders(user=Depends(get_user)):
    # my order history, newest first
    return (
        admin_db.table("orders")
        .select("*")
        .eq("user_id", user.id)
        .order("order_timestamp", desc=True)
        .execute()
        .data
    )
