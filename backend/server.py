from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Optional, List
from pymongo import MongoClient
from bson import ObjectId
import os
from datetime import datetime
import hashlib
import hmac

app = FastAPI()

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# MongoDB Connection
MONGO_URL = os.environ.get('MONGO_URL', 'mongodb://localhost:27017/')
client = MongoClient(MONGO_URL)
db = client['ranga_store']
products_collection = db['products']
orders_collection = db['orders']

# Razorpay Configuration (you'll need to add your keys to .env)
RAZORPAY_KEY_ID = os.environ.get('RAZORPAY_KEY_ID', 'rzp_test_XXXXXXXX')
RAZORPAY_KEY_SECRET = os.environ.get('RAZORPAY_KEY_SECRET', 'YOUR_SECRET_KEY')

# Models
class Product(BaseModel):
    title: str
    description: str
    price: float
    image: Optional[str] = ""
    accountDetails: Optional[str] = ""
    status: str = "available"

class ProductUpdate(BaseModel):
    title: Optional[str] = None
    description: Optional[str] = None
    price: Optional[float] = None
    image: Optional[str] = None
    accountDetails: Optional[str] = None
    status: Optional[str] = None

class CustomerDetails(BaseModel):
    name: str
    email: str
    phone: str
    telegram: Optional[str] = ""

class OrderCreate(BaseModel):
    productId: str
    customerDetails: CustomerDetails
    amount: float

class PaymentVerify(BaseModel):
    razorpayOrderId: str
    razorpayPaymentId: str
    razorpaySignature: str
    productId: str

# Helper function to serialize MongoDB documents
def serialize_doc(doc):
    if doc:
        doc['_id'] = str(doc['_id'])
    return doc

# Routes

@app.get("/api/")
async def root():
    return {"message": "Ranga Store API is running!"}

# Public Product Routes
@app.get("/api/products")
async def get_products():
    products = list(products_collection.find())
    return [serialize_doc(p) for p in products]

@app.get("/api/products/{product_id}")
async def get_product(product_id: str):
    try:
        product = products_collection.find_one({"_id": ObjectId(product_id)})
        if not product:
            raise HTTPException(status_code=404, detail="Product not found")
        return serialize_doc(product)
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))

# Admin Product Routes
@app.get("/api/admin/products")
async def admin_get_products():
    products = list(products_collection.find())
    return [serialize_doc(p) for p in products]

@app.post("/api/admin/products")
async def create_product(product: Product):
    product_dict = product.dict()
    product_dict['createdAt'] = datetime.now()
    result = products_collection.insert_one(product_dict)
    product_dict['_id'] = str(result.inserted_id)
    return product_dict

@app.put("/api/admin/products/{product_id}")
async def update_product(product_id: str, product: ProductUpdate):
    try:
        update_data = {k: v for k, v in product.dict().items() if v is not None}
        if not update_data:
            raise HTTPException(status_code=400, detail="No data to update")
        
        result = products_collection.update_one(
            {"_id": ObjectId(product_id)},
            {"$set": update_data}
        )
        
        if result.matched_count == 0:
            raise HTTPException(status_code=404, detail="Product not found")
        
        updated_product = products_collection.find_one({"_id": ObjectId(product_id)})
        return serialize_doc(updated_product)
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))

@app.delete("/api/admin/products/{product_id}")
async def delete_product(product_id: str):
    try:
        result = products_collection.delete_one({"_id": ObjectId(product_id)})
        if result.deleted_count == 0:
            raise HTTPException(status_code=404, detail="Product not found")
        return {"message": "Product deleted successfully"}
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))

@app.get("/api/admin/stats")
async def get_stats():
    total = products_collection.count_documents({})
    available = products_collection.count_documents({"status": "available"})
    sold = products_collection.count_documents({"status": "sold"})
    
    # Calculate revenue from sold products
    sold_products = list(products_collection.find({"status": "sold"}))
    revenue = sum([p.get('price', 0) for p in sold_products])
    
    return {
        "total": total,
        "available": available,
        "sold": sold,
        "revenue": revenue
    }

# Order & Payment Routes
@app.post("/api/orders/create")
async def create_order(order_data: OrderCreate):
    try:
        # Verify product exists and is available
        product = products_collection.find_one({"_id": ObjectId(order_data.productId)})
        if not product:
            raise HTTPException(status_code=404, detail="Product not found")
        if product.get('status') == 'sold':
            raise HTTPException(status_code=400, detail="Product already sold")
        
        # For demo purposes, we'll create a mock Razorpay order
        # In production, you would use the Razorpay SDK:
        # import razorpay
        # client = razorpay.Client(auth=(RAZORPAY_KEY_ID, RAZORPAY_KEY_SECRET))
        # razorpay_order = client.order.create({
        #     "amount": int(order_data.amount * 100),
        #     "currency": "INR",
        #     "payment_capture": 1
        # })
        
        # Mock order for demo
        razorpay_order_id = f"order_mock_{datetime.now().timestamp()}"
        
        # Save order to database
        order_doc = {
            "razorpayOrderId": razorpay_order_id,
            "productId": order_data.productId,
            "customerDetails": order_data.customerDetails.dict(),
            "amount": order_data.amount,
            "status": "pending",
            "createdAt": datetime.now()
        }
        orders_collection.insert_one(order_doc)
        
        return {
            "razorpayOrderId": razorpay_order_id,
            "amount": int(order_data.amount * 100),  # Amount in paise
            "razorpayKey": RAZORPAY_KEY_ID
        }
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/api/orders/verify")
async def verify_payment(payment_data: PaymentVerify):
    try:
        # In production, verify the payment signature:
        # generated_signature = hmac.new(
        #     RAZORPAY_KEY_SECRET.encode(),
        #     f"{payment_data.razorpayOrderId}|{payment_data.razorpayPaymentId}".encode(),
        #     hashlib.sha256
        # ).hexdigest()
        # 
        # if generated_signature != payment_data.razorpaySignature:
        #     raise HTTPException(status_code=400, detail="Invalid payment signature")
        
        # For demo, we'll accept any payment
        # Update order status
        orders_collection.update_one(
            {"razorpayOrderId": payment_data.razorpayOrderId},
            {"$set": {
                "status": "completed",
                "razorpayPaymentId": payment_data.razorpayPaymentId,
                "completedAt": datetime.now()
            }}
        )
        
        # Mark product as sold
        products_collection.update_one(
            {"_id": ObjectId(payment_data.productId)},
            {"$set": {"status": "sold"}}
        )
        
        # Get product details to send to customer
        product = products_collection.find_one({"_id": ObjectId(payment_data.productId)})
        
        return {
            "success": True,
            "message": "Payment verified successfully",
            "accountDetails": product.get('accountDetails', 'Contact support for account details')
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8001)
