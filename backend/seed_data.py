#!/usr/bin/env python3
"""Seed script to add sample BGMI IDs to the database"""

import os
from pymongo import MongoClient
from datetime import datetime

MONGO_URL = os.environ.get('MONGO_URL', 'mongodb://localhost:27017/')
client = MongoClient(MONGO_URL)
db = client['ranga_store']
products_collection = db['products']

# Sample products
sample_products = [
    {
        "title": "Conqueror BGMI ID - Season 25",
        "description": "Premium Conqueror tier account with exclusive skins, emotes, and achievements. Season 25 Conqueror title with 450+ matches played. KD Ratio: 5.2. Includes rare gun skins and outfits.",
        "price": 7999,
        "image": "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=800&q=80",
        "accountDetails": "Username: conqueror_pro_25\nPassword: [Will be shared after purchase]\nEmail: [Will be shared after purchase]\nNote: Change password immediately after purchase",
        "status": "available",
        "createdAt": datetime.now()
    },
    {
        "title": "Ace Master BGMI Account",
        "description": "Ace Master tier with Crown Frame. 300+ matches, 4.8 KD ratio. Multiple legendary gun skins including Glacier M416. Mythic outfits included.",
        "price": 5499,
        "image": "https://images.unsplash.com/photo-1538481199705-c710c4e965fc?w=800&q=80",
        "accountDetails": "Username: ace_master_pro\nPassword: [Will be shared after purchase]\nEmail: [Will be shared after purchase]",
        "status": "available",
        "createdAt": datetime.now()
    },
    {
        "title": "Crown Tier BGMI ID - Rare Skins",
        "description": "Crown tier account loaded with rare skins. Includes Glacier M416, Fool M416, and multiple legendary outfits. 200+ matches, 4.2 KD ratio.",
        "price": 3999,
        "image": "https://images.unsplash.com/photo-1552820728-8b83bb6b773f?w=800&q=80",
        "accountDetails": "Will be provided after payment verification",
        "status": "available",
        "createdAt": datetime.now()
    },
    {
        "title": "Diamond Tier - UC Loaded",
        "description": "Diamond tier account with 3200 UC loaded. Multiple royal pass unlocks, legendary emotes, and premium skins. Perfect for mid-level players.",
        "price": 2999,
        "image": "https://images.unsplash.com/photo-1511512578047-dfb367046420?w=800&q=80",
        "accountDetails": "Account details will be shared via Telegram after payment",
        "status": "available",
        "createdAt": datetime.now()
    },
    {
        "title": "Platinum+ Account with Mythics",
        "description": "Platinum tier with multiple mythic outfits and gun skins. 150+ matches, clean account history. Includes rare emotes and achievements.",
        "price": 1999,
        "image": "https://images.unsplash.com/photo-1556438064-2d7646166914?w=800&q=80",
        "accountDetails": "Details provided after successful payment",
        "status": "available",
        "createdAt": datetime.now()
    },
    {
        "title": "Gold Tier Starter Pack",
        "description": "Perfect starter account for new players. Gold tier with basic skins and outfits. 50+ matches played. Great for learning ranked gameplay.",
        "price": 999,
        "image": "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=800&q=80",
        "accountDetails": "Instant delivery after payment",
        "status": "available",
        "createdAt": datetime.now()
    }
]

def seed_database():
    # Clear existing products (optional - comment out if you want to keep existing data)
    # products_collection.delete_many({})
    
    # Insert sample products
    result = products_collection.insert_many(sample_products)
    print(f"✅ Successfully added {len(result.inserted_ids)} sample products to the database!")
    print(f"\n📦 Products added:")
    for i, product in enumerate(sample_products, 1):
        print(f"{i}. {product['title']} - ₹{product['price']}")

if __name__ == "__main__":
    try:
        seed_database()
        print("\n🎮 Database seeded successfully! Visit /shop to see the products.")
    except Exception as e:
        print(f"❌ Error seeding database: {e}")
    finally:
        client.close()
