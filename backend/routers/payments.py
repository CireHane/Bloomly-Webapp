from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel

from supadb import admin_db, get_user

router = APIRouter()


class PaymentIn(BaseModel):
    order_id: str
    payment_method: str


@router.post("/payments")
def pay(body: PaymentIn, user=Depends(get_user)):
    # the order must be mine
    order = (
        admin_db.table("orders")
        .select("order_id, total_price")
        .eq("order_id", body.order_id)
        .eq("user_id", user.id)
        .execute()
        .data
    )
    if not order:
        raise HTTPException(status_code=404, detail="Order not found")

    # one payment per order
    already = (
        admin_db.table("payments")
        .select("payment_id")
        .eq("order_id", body.order_id)
        .execute()
        .data
    )
    if already:
        raise HTTPException(status_code=400, detail="This order is already paid")

    # the amount comes from the order, never from the frontend
    payment = (
        admin_db.table("payments")
        .insert({
            "order_id": body.order_id,
            "payment_method": body.payment_method,
            "payment_amount": order[0]["total_price"],
            "payment_status": "paid",
        })
        .select("*")
        .single()
        .execute()
        .data
    )

    return payment


@router.get("/payments/{order_id}")
def get_payment(order_id: str, user=Depends(get_user)):
    # my payment for one order
    payment = (
        admin_db.table("payments")
        .select("*, orders!inner(user_id)")
        .eq("order_id", order_id)
        .eq("orders.user_id", user.id)
        .execute()
        .data
    )
    if not payment:
        raise HTTPException(status_code=404, detail="No payment for this order")

    payment[0].pop("orders", None)
    return payment[0]
