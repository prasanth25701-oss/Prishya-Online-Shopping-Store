
/* =========================================
   PRISHYA - ONLINE SHOPPING STORE
   COMPLETE NEW JAVASCRIPT
   ========================================= */

// =========================================
// 1. PRODUCT DATABASE - 160 PRODUCTS
// =========================================

const products = [

    // FASHION
    { id: 1, name: "Men Casual Shirt", category: "Fashion", price: 799, image: "https://images.unsplash.com/photo-1603252109303-2751441dd157?w=500" },
    { id: 2, name: "Men T-Shirt", category: "Fashion", price: 499, image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500" },
    { id: 3, name: "Women Dress", category: "Fashion", price: 1199, image: "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=500" },
    { id: 4, name: "Denim Jeans", category: "Fashion", price: 999, image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=500" },
    { id: 5, name: "Hoodie", category: "Fashion", price: 899, image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=500" },
    { id: 6, name: "Formal Shirt", category: "Fashion", price: 899, image: "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=500" },
    { id: 7, name: "Women Top", category: "Fashion", price: 599, image: "https://images.unsplash.com/photo-1551163943-3f6a855d1153?w=500" },
    { id: 8, name: "Jacket", category: "Fashion", price: 1499, image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500" },
    { id: 9, name: "Men Sneakers", category: "Fashion", price: 1499, image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500" },
    { id: 10, name: "Winter Sweater", category: "Fashion", price: 1099, image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=500" },
    { id: 11, name: "Cotton Kurti", category: "Fashion", price: 699, image: "https://images.unsplash.com/photo-1742800786544-e935375035e3?auto=format&fit=crop&w=500&q=80" },
    { id: 12, name: "Women Jeans", category: "Fashion", price: 899, image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=500" },
    { id: 13, name: "Polo T-Shirt", category: "Fashion", price: 599, image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500" },
    { id: 14, name: "Track Pants", category: "Fashion", price: 699, image: "https://images.unsplash.com/photo-1552902865-b72c031ac5ea?w=500" },
    { id: 15, name: "Women Skirt", category: "Fashion", price: 799, image: "https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?w=500" },
    { id: 16, name: "Blazer", category: "Fashion", price: 1999, image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=500" },
    { id: 17, name: "Printed Shirt", category: "Fashion", price: 749, image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=500" },
    { id: 18, name: "Women Sweater", category: "Fashion", price: 999, image: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=500" },
    { id: 19, name: "Shorts", category: "Fashion", price: 499, image: "https://images.unsplash.com/photo-1591195853828-11db59a44f6b?w=500" },
    { id: 20, name: "Traditional Wear", category: "Fashion", price: 1599, image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=500" },

    // ELECTRONICS
    { id: 21, name: "Smart Watch", category: "Electronics", price: 2499, image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500" },
    { id: 22, name: "Headphones", category: "Electronics", price: 1299, image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500" },
    { id: 23, name: "Wireless Speaker", category: "Electronics", price: 1799, image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500" },
    { id: 24, name: "Digital Camera", category: "Electronics", price: 15999, image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500" },
    { id: 25, name: "Laptop", category: "Electronics", price: 45999, image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500" },
    { id: 26, name: "Smartphone", category: "Electronics", price: 18999, image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500" },
    { id: 27, name: "Keyboard", category: "Electronics", price: 999, image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500" },
    { id: 28, name: "Computer Mouse", category: "Electronics", price: 499, image: "https://images.unsplash.com/photo-1527814050087-3793815479db?w=500" },
    { id: 29, name: "Tablet", category: "Electronics", price: 12999, image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=500" },
    { id: 30, name: "Gaming Controller", category: "Electronics", price: 1999, image: "https://images.unsplash.com/photo-1592840496694-26d035b52b48?w=500" },
    { id: 31, name: "Power Bank", category: "Electronics", price: 899, image: "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=500" },
    { id: 32, name: "Bluetooth Earbuds", category: "Electronics", price: 1499, image: "https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?w=500" },
    { id: 33, name: "Monitor", category: "Electronics", price: 8999, image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=500" },
    { id: 34, name: "Printer", category: "Electronics", price: 5999, image: "https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?w=500" },
    { id: 35, name: "Webcam", category: "Electronics", price: 1999, image: "https://images.unsplash.com/photo-1762681290673-ba1ad4ea0875?auto=format&fit=crop&w=500&q=80" },
    { id: 36, name: "Microphone", category: "Electronics", price: 2499, image: "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?w=500" },
    { id: 37, name: "Television", category: "Electronics", price: 25999, image: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=500" },
    { id: 38, name: "Gaming Laptop", category: "Electronics", price: 69999, image: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=500" },
    { id: 39, name: "Smart Bulb", category: "Electronics", price: 499, image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=500" },
    { id: 40, name: "USB Flash Drive", category: "Electronics", price: 399, image: "https://images.unsplash.com/photo-1531492746076-161ca9bcad58?w=500" },

    // ACCESSORIES
    { id: 41, name: "Leather Bag", category: "Accessories", price: 999, image: "https://images.unsplash.com/photo-1630348051269-9cc9fb1852a5?auto=format&fit=crop&w=500&q=80" },
    { id: 42, name: "Sunglasses", category: "Accessories", price: 599, image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500" },
    { id: 43, name: "Wrist Watch", category: "Accessories", price: 1499, image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=500" },
    { id: 44, name: "Wallet", category: "Accessories", price: 499, image: "https://images.unsplash.com/photo-1627123424574-724758594e93?w=500" },
    { id: 45, name: "Backpack", category: "Accessories", price: 1199, image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500" },
    { id: 46, name: "Handbag", category: "Accessories", price: 1599, image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=500" },
    { id: 47, name: "Leather Belt", category: "Accessories", price: 699, image: "https://images.unsplash.com/photo-1664286074176-5206ee5dc878?auto=format&fit=crop&w=500&q=80" },
    { id: 48, name: "Cap", category: "Accessories", price: 299, image: "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=500" },
    { id: 49, name: "Necklace", category: "Accessories", price: 699, image: "https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=500" },
    { id: 50, name: "Bracelet", category: "Accessories", price: 399, image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=500" },
    { id: 51, name: "Earrings", category: "Accessories", price: 299, image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=500" },
    { id: 52, name: "Ring", category: "Accessories", price: 499, image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=500" },
    { id: 53, name: "Travel Bag", category: "Accessories", price: 1899, image: "https://images.unsplash.com/photo-1565026057447-bc90a3dceb87?w=500" },
    { id: 54, name: "Card Holder", category: "Accessories", price: 349, image: "https://images.unsplash.com/photo-1627123424574-724758594e93?w=500" },
    { id: 55, name: "Scarf", category: "Accessories", price: 399, image: "https://images.unsplash.com/photo-1601924994987-69e26d50dc26?w=500" },
    { id: 56, name: "Keychain", category: "Accessories", price: 149, image: "https://images.unsplash.com/photo-1611078489935-0cb964de46d6?w=500" },
    { id: 57, name: "Hair Band", category: "Accessories", price: 199, image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=500" },
    { id: 58, name: "Travel Pouch", category: "Accessories", price: 499, image: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=500" },
    { id: 59, name: "Tie", category: "Accessories", price: 349, image: "https://images.unsplash.com/photo-1589756823695-278bc923f962?w=500" },
    { id: 60, name: "Fashion Watch", category: "Accessories", price: 1799, image: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=500" },

    // FOOTWEAR
    { id: 61, name: "Running Shoes", category: "Footwear", price: 1799, image: "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=500" },
    { id: 62, name: "Sports Shoes", category: "Footwear", price: 1999, image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500" },
    { id: 63, name: "Women Heels", category: "Footwear", price: 1299, image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=500" },
    { id: 64, name: "Casual Shoes", category: "Footwear", price: 999, image: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=500" },
    { id: 65, name: "Sandals", category: "Footwear", price: 599, image: "https://images.unsplash.com/photo-1603487742131-4160ec999306?w=500" },
    { id: 66, name: "Formal Shoes", category: "Footwear", price: 1599, image: "https://images.unsplash.com/photo-1614252369475-531eba835eb1?w=500" },
    { id: 67, name: "White Sneakers", category: "Footwear", price: 1499, image: "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=500" },
    { id: 68, name: "Boots", category: "Footwear", price: 2199, image: "https://images.unsplash.com/photo-1608256246200-53e635b5b65f?w=500" },
    { id: 69, name: "Flip Flops", category: "Footwear", price: 299, image: "https://images.unsplash.com/photo-1603487742131-4160ec999306?w=500" },
    { id: 70, name: "Loafers", category: "Footwear", price: 1299, image: "https://images.unsplash.com/photo-1531310197839-ccf54634509e?w=500" },
    { id: 71, name: "Walking Shoes", category: "Footwear", price: 1199, image: "https://images.unsplash.com/photo-1552346154-21d32810aba3?w=500" },
    { id: 72, name: "Kids Shoes", category: "Footwear", price: 699, image: "https://images.unsplash.com/photo-1514989940723-e8e51635b782?w=500" },
    { id: 73, name: "Wedge Sandals", category: "Footwear", price: 1099, image: "https://images.unsplash.com/photo-1562273138-f46be4ebdf33?w=500" },
    { id: 74, name: "Canvas Shoes", category: "Footwear", price: 999, image: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=500" },
    { id: 75, name: "Slippers", category: "Footwear", price: 249, image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=500" },
    { id: 76, name: "Party Wear Heels", category: "Footwear", price: 1799, image: "https://images.unsplash.com/photo-1515347619252-60a4bf4fff4f?w=500" },
    { id: 77, name: "Trekking Shoes", category: "Footwear", price: 2499, image: "https://images.unsplash.com/photo-1551632811-561732d1e306?w=500" },
    { id: 78, name: "Leather Sandals", category: "Footwear", price: 799, image: "https://images.unsplash.com/photo-1603487742131-4160ec999306?w=500" },
    { id: 79, name: "High Top Sneakers", category: "Footwear", price: 1899, image: "https://images.unsplash.com/photo-1520256862855-398228c41684?w=500" },
    { id: 80, name: "Running Trainers", category: "Footwear", price: 1699, image: "https://images.unsplash.com/photo-1539185441755-769473a23570?w=500" },

    // BEAUTY
    { id: 81, name: "Face Wash", category: "Beauty", price: 199, image: "https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?w=500" },
    { id: 82, name: "Skin Care Cream", category: "Beauty", price: 349, image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=500" },
    { id: 83, name: "Perfume", category: "Beauty", price: 799, image: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=500" },
    { id: 84, name: "Makeup Kit", category: "Beauty", price: 999, image: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=500" },
    { id: 85, name: "Lipstick", category: "Beauty", price: 299, image: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=500" },
    { id: 86, name: "Face Serum", category: "Beauty", price: 499, image: "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?w=500" },
    { id: 87, name: "Body Lotion", category: "Beauty", price: 249, image: "https://images.unsplash.com/photo-1681880096619-0fe10e24b048?auto=format&fit=crop&w=500&q=80" },
    { id: 88, name: "Shampoo", category: "Beauty", price: 299, image: "https://images.unsplash.com/photo-1761125802333-d145773f4461?auto=format&fit=crop&w=500&q=80" },
    { id: 89, name: "Conditioner", category: "Beauty", price: 279, image: "https://images.unsplash.com/photo-1755655618085-e0267f9fbd81?auto=format&fit=crop&w=500&q=80" },
    { id: 90, name: "Nail Polish", category: "Beauty", price: 149, image: "https://images.unsplash.com/photo-1632345031435-8727f6897d53?w=500" },
    { id: 91, name: "Makeup Brush Set", category: "Beauty", price: 399, image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=500" },
    { id: 92, name: "Sunscreen", category: "Beauty", price: 349, image: "https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?w=500" },
    { id: 93, name: "Hair Oil", category: "Beauty", price: 199, image: "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=500" },
    { id: 94, name: "Face Mask", category: "Beauty", price: 99, image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=500" },
    { id: 95, name: "Compact Powder", category: "Beauty", price: 299, image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=500" },
    { id: 96, name: "Eye Liner", category: "Beauty", price: 199, image: "https://images.unsplash.com/photo-1631214524020-7e18db9a8f92?w=500" },
    { id: 97, name: "Hair Dryer", category: "Beauty", price: 1199, image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=500" },
    { id: 98, name: "Beauty Gift Set", category: "Beauty", price: 899, image: "https://images.unsplash.com/photo-1765963449601-02d96e3dcfcb?auto=format&fit=crop&w=500&q=80" },
    { id: 99, name: "Moisturizer", category: "Beauty", price: 299, image: "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?w=500" },
    { id: 100, name: "Makeup Remover", category: "Beauty", price: 249, image: "https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?w=500" },

    // HOME
    { id: 101, name: "Coffee Mug", category: "Home", price: 199, image: "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=500" },
    { id: 102, name: "Table Lamp", category: "Home", price: 899, image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=500" },
    { id: 103, name: "Cushion", category: "Home", price: 299, image: "https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?w=500" },
    { id: 104, name: "Wall Clock", category: "Home", price: 599, image: "https://images.unsplash.com/photo-1563861826100-9cb868fdbe1c?w=500" },
    { id: 105, name: "Plant Pot", category: "Home", price: 499, image: "https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=500" },
    { id: 106, name: "Water Bottle", category: "Home", price: 249, image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=500" },
    { id: 107, name: "Dinner Plate Set", category: "Home", price: 799, image: "https://images.unsplash.com/photo-1603199506016-b9a594b593c0?w=500" },
    { id: 108, name: "Storage Basket", category: "Home", price: 349, image: "https://images.unsplash.com/photo-1593085260707-5377ba37f868?w=500" },
    { id: 109, name: "Bedsheet", category: "Home", price: 999, image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=500" },
    { id: 110, name: "Kitchen Pan", category: "Home", price: 699, image: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?w=500" },
    { id: 111, name: "Cooking Pot", category: "Home", price: 799, image: "https://images.unsplash.com/flagged/photo-1571902241554-82ec31087fe3?w=500" },
    { id: 112, name: "Cutlery Set", category: "Home", price: 499, image: "https://images.unsplash.com/photo-1499933374294-4584851497cc?w=500" },
    { id: 113, name: "Floor Mat", category: "Home", price: 299, image: "https://images.unsplash.com/photo-1600166898405-da9535204843?w=500" },
    { id: 114, name: "Wall Decor", category: "Home", price: 599, image: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=500" },
    { id: 115, name: "Laundry Basket", category: "Home", price: 449, image: "https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=500" },
    { id: 116, name: "Desk Organizer", category: "Home", price: 299, image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=500" },
    { id: 117, name: "Curtains", category: "Home", price: 799, image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=500" },
    { id: 118, name: "Photo Frame", category: "Home", price: 249, image: "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?w=500" },
    { id: 119, name: "Kitchen Container", category: "Home", price: 399, image: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?w=500" },
    { id: 120, name: "Sofa Throw", category: "Home", price: 699, image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=500" },

    // SPORTS
    { id: 121, name: "Cricket Bat", category: "Sports", price: 899, image: "https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=500" },
    { id: 122, name: "Football", category: "Sports", price: 599, image: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=500" },
    { id: 123, name: "Gym Dumbbells", category: "Sports", price: 799, image: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=500" },
    { id: 124, name: "Yoga Mat", category: "Sports", price: 499, image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=500" },
    { id: 125, name: "Basketball", category: "Sports", price: 699, image: "https://images.unsplash.com/photo-1519861531473-9200262188bf?w=500" },
    { id: 126, name: "Tennis bat", category: "Sports", price: 1299, image: "https://images.unsplash.com/photo-1670252751272-8ce520dc1a95?w=500" },
    { id: 127, name: "Badminton Bat", category: "Sports", price: 899, image: "https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?w=500" },
    { id: 128, name: "Skipping Rope", category: "Sports", price: 199, image: "https://images.unsplash.com/photo-1750325020891-093e475f7fe2?w=500" },
    { id: 129, name: "Gym Gloves", category: "Sports", price: 299, image: "https://images.unsplash.com/photo-1557127972-1c446ea89ea5?w=500" },
    { id: 130, name: "Resistance Bands", category: "Sports", price: 349, image: "https://images.unsplash.com/photo-1757213575796-d70914b8c0ca?w=500" },
    { id: 131, name: "Sports Bottle", category: "Sports", price: 249, image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=500" },
    { id: 132, name: "Football Shoes", category: "Sports", price: 1799, image: "https://images.unsplash.com/photo-1641005951826-00eefd13afd5?w=500" },
    { id: 133, name: "Cricket Gloves", category: "Sports", price: 599, image: "https://images.unsplash.com/photo-1794500240531-2d2a94cc0cd9?w=500" },
    { id: 134, name: "Sports Jersey", category: "Sports", price: 699, image: "https://images.unsplash.com/photo-1689624291744-034ee30c8799?w=500" },
    { id: 135, name: "Exercise Ball", category: "Sports", price: 599, image: "https://images.unsplash.com/photo-1772450014091-84b209abfa70?w=500" },
    { id: 136, name: "Cycling Helmet", category: "Sports", price: 999, image: "https://images.unsplash.com/photo-1701522814809-c339c2b60a7b?w=500" },
    { id: 137, name: "Sports Cap", category: "Sports", price: 299, image: "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=500" },
    { id: 138, name: "Gym Bag", category: "Sports", price: 799, image: "https://images.unsplash.com/photo-1689007657910-544b2dea3bb0?w=500" },
    { id: 139, name: "Tennis Ball Set", category: "Sports", price: 249, image: "https://images.unsplash.com/photo-1627314387807-df615e8567de?w=500" },
    { id: 140, name: "Kabaddi Practice Mat", category: "Sports", price: 1999, image: "https://images.unsplash.com/photo-1771909720952-3f6aea71ab4e?w=500" },

    // BOOKS
    { id: 141, name: "Programming Book", category: "Books", price: 499, image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=500" },
    { id: 142, name: "Novel Book", category: "Books", price: 299, image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=500" },
    { id: 143, name: "Notebook", category: "Books", price: 149, image: "https://images.unsplash.com/photo-1531346878377-a5be20888e57?w=500" },
    { id: 144, name: "Study Book", category: "Books", price: 399, image: "https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=500" },
    { id: 145, name: "Diary", category: "Books", price: 199, image: "https://images.unsplash.com/photo-1517842645767-c639042777db?w=500" },
    { id: 146, name: "Java Programming", category: "Books", price: 599, image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=500" },
    { id: 147, name: "Python Programming", category: "Books", price: 549, image: "https://images.unsplash.com/photo-1532012197267-da84d127e765?w=500" },
    { id: 148, name: "HTML CSS Guide", category: "Books", price: 399, image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=500" },
    { id: 149, name: "JavaScript Guide", category: "Books", price: 499, image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=500" },
    { id: 150, name: "Database Book", category: "Books", price: 599, image: "https://images.unsplash.com/photo-1532012197267-da84d127e765?w=500" },
    { id: 151, name: "English Grammar", category: "Books", price: 249, image: "https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=500" },
    { id: 152, name: "Motivational Book", category: "Books", price: 299, image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=500" },
    { id: 153, name: "Business Management", category: "Books", price: 449, image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=500" },
    { id: 154, name: "Science Book", category: "Books", price: 349, image: "https://images.unsplash.com/photo-1532012197267-da84d127e765?w=500" },
    { id: 155, name: "History Book", category: "Books", price: 299, image: "https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=500" },
    { id: 156, name: "Maths Guide", category: "Books", price: 279, image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=500" },
    { id: 157, name: "Computer Science", category: "Books", price: 699, image: "https://images.unsplash.com/photo-1532012197267-da84d127e765?w=500" },
    { id: 158, name: "Tamil Novel", category: "Books", price: 199, image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=500" },
    { id: 159, name: "Kids Story Book", category: "Books", price: 249, image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=500" },
    { id: 160, name: "SQL Learning Book", category: "Books", price: 499, image: "https://images.unsplash.com/photo-1532012197267-da84d127e765?w=500" }

];


// =========================================
// 2. CART AND CURRENT PRODUCT
// =========================================

let cart = JSON.parse(localStorage.getItem("shoppingCart")) || [];
let currentProduct = null;
let selectedSize = "";
let selectedColor = "";

cart = cart.map(item => ({
    ...item,
    quantity: Number(item.quantity) || 1,
    size: item.size || "One Size",
    color: item.color || "Blue"
}));

// =========================================
// 3. HELPER FUNCTIONS
// =========================================

function formatPrice(price) {
    return "₹" + Number(price).toLocaleString("en-IN");
}

function getProductSizes(product) {
    const name = product.name.toLowerCase();
    const category = product.category.toLowerCase();

    if (
        category === "footwear" ||
        name.includes("sneaker") ||
        name.includes("shoe") ||
        name.includes("heels") ||
        name.includes("sandal") ||
        name.includes("slipper") ||
        name.includes("boot") ||
        name.includes("loafers")
    ) {
        return ["6", "7", "8", "9", "10"];
    }

    if (
        (category === "fashion" && !name.includes("sneaker")) ||
        name.includes("sports jersey")
    ) {
        return ["S", "M", "L", "XL", "XXL"];
    }

    return ["One Size"];
}

const productColors = [
    { name: "Blue", code: "#0866ff" },
    { name: "Black", code: "#171717" },
    { name: "White", code: "#ffffff" },
    { name: "Red", code: "#e53935" },
    { name: "Grey", code: "#808080" }
];

// =========================================
// 4. DISPLAY PRODUCTS
// =========================================

function displayProducts(list) {
    const productList = document.getElementById("product-list");

    if (!productList) return;

    if (list.length === 0) {
        productList.innerHTML =
            '<p class="no-products">No products found!</p>';
        return;
    }

    productList.innerHTML = list.map(product => `
        <div class="product-card"
             onclick="openProductDetails(${product.id})">

            <img
                src="${product.image}"
                alt="${product.name}"
                onerror="this.src='https://placehold.co/500x300?text=Product'"
            >

            <div class="product-info">
                <h3>${product.name}</h3>
                <p>${product.category}</p>
                <p class="price">${formatPrice(product.price)}</p>

                <button type="button"
                    onclick="event.stopPropagation(); openProductDetails(${product.id})">
                    View Details
                </button>
            </div>
        </div>
    `).join("");
}

// =========================================
// 5. OPEN PRODUCT DETAILS
// =========================================

function openProductDetails(id) {
    const product = products.find(item => item.id === Number(id));

    if (!product) return;

    currentProduct = product;
    selectedSize = "";
    selectedColor = "";

    const detailsSection =
        document.getElementById("product-details-section");

    const detailsContent =
        document.getElementById("product-details-content");

    const productList =
        document.getElementById("product-list");

    const relatedProducts =
        document.getElementById("related-products");

    if (!detailsSection || !detailsContent) {
        alert("Product details section is missing in HTML.");
        return;
    }

    if (productList) productList.style.display = "none";

    detailsSection.hidden = false;
    detailsSection.style.display = "block";

    const sizes = getProductSizes(product);
    const needsSize = sizes.length > 1;

    detailsContent.innerHTML = `
        <div class="product-detail-image">
            <img
                src="${product.image}"
                alt="${product.name}"
                onerror="this.src='https://placehold.co/500x300?text=Product'"
            >
        </div>

        <div class="product-detail-info">

            <p class="detail-category">${product.category}</p>

            <h2>${product.name}</h2>

            <h3 class="detail-price">${formatPrice(product.price)}</h3>

            <p class="detail-description">
                Quality product from Prishya Online Shopping Store.
                Enjoy easy and happy shopping!
            </p>

            ${needsSize ? `
                <div class="product-size-selection">
                    <h4>Select Size</h4>

                    <div class="size-options">
                        ${sizes.map(size => `
                            <button
                                type="button"
                                class="size-btn"
                                onclick="selectProductSize('${size}', this)">
                                ${size}
                            </button>
                        `).join("")}
                    </div>
                </div>
            ` : `
                <p class="one-size-label">Size: One Size</p>
            `}

            <div class="product-color-selection">
                <h4>Select Colour</h4>

                <div class="color-options">
                    ${productColors.map(color => `
                        <button
                            type="button"
                            class="color-btn"
                            title="${color.name}"
                            aria-label="${color.name}"
                            style="background:${color.code}"
                            onclick="selectProductColor('${color.name}', this)">
                        </button>
                    `).join("")}
                </div>

                <p class="selected-color-text">
                    Selected Colour: <span id="selected-color-name">None</span>
                </p>
            </div>

            <button
                type="button"
                class="details-add-cart"
                onclick="addSelectedProductToCart()">
                Add to Cart
            </button>

        </div>
    `;

    if (!needsSize) selectedSize = "One Size";

    if (relatedProducts) {
        const related = products
            .filter(item =>
                item.category === product.category &&
                item.id !== product.id
            )
            .slice(0, 4);

        relatedProducts.innerHTML = related.map(item => `
            <div class="product-card"
                 onclick="openProductDetails(${item.id})">

                <img
                    src="${item.image}"
                    alt="${item.name}"
                    onerror="this.src='https://placehold.co/500x300?text=Product'"
                >

                <h3>${item.name}</h3>
                <p>${formatPrice(item.price)}</p>

                <button type="button"
                    onclick="event.stopPropagation(); openProductDetails(${item.id})">
                    View Product
                </button>
            </div>
        `).join("");
    }

    detailsSection.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}

// =========================================
// 6. SELECT SIZE
// =========================================

function selectProductSize(size, button) {
    selectedSize = size;

    document.querySelectorAll(".size-btn").forEach(btn => {
        btn.classList.remove("active");
    });

    button.classList.add("active");
}

// =========================================
// 7. SELECT COLOUR
// =========================================

function selectProductColor(color, button) {
    selectedColor = color;

    document.querySelectorAll(".color-btn").forEach(btn => {
        btn.classList.remove("active");
    });

    button.classList.add("active");

    const colorName = document.getElementById("selected-color-name");

    if (colorName) {
        colorName.innerText = color;
    }
}

// =========================================
// 8. CLOSE PRODUCT DETAILS
// =========================================

function closeProductDetails() {
    const detailsSection =
        document.getElementById("product-details-section");

    const productList =
        document.getElementById("product-list");

    if (detailsSection) {
        detailsSection.hidden = true;
        detailsSection.style.display = "none";
    }

    if (productList) {
        productList.style.display = "";
        productList.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    }

    currentProduct = null;
    selectedSize = "";
    selectedColor = "";
}

// =========================================
// 9. ADD SELECTED PRODUCT TO CART
// =========================================

function addSelectedProductToCart() {
    if (!currentProduct) return;

    const sizes = getProductSizes(currentProduct);

    if (sizes.length > 1 && !selectedSize) {
        alert("Please select a size first!");
        return;
    }

    if (!selectedColor) {
        alert("Please select a colour first!");
        return;
    }

    addToCart(
        currentProduct.id,
        selectedSize || "One Size",
        selectedColor
    );
}

// =========================================
// 10. ADD TO CART
// =========================================

function addToCart(id, size = "One Size", color = "Blue") {
    const product = products.find(item => item.id === Number(id));

    if (!product) return;

    const existingItem = cart.find(item =>
        Number(item.id) === Number(id) &&
        item.size === size &&
        item.color === color
    );

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            ...product,
            size: size,
            color: color,
            quantity: 1
        });
    }

    updateCart();

    alert(product.name + " added to cart!");
}

// =========================================
// 11. UPDATE CART
// =========================================

function updateCart() {
    localStorage.setItem("shoppingCart", JSON.stringify(cart));

    const cartCount = document.getElementById("cart-count");

    if (cartCount) {
        const totalItems = cart.reduce(
            (total, item) => total + item.quantity,
            0
        );

        cartCount.innerText = totalItems;
    }

    displayCart();
}

// =========================================
// 12. DISPLAY CART
// =========================================

function displayCart() {
    const cartItems = document.getElementById("cart-items");
    const cartTotal = document.getElementById("cart-total");

    if (!cartItems) return;

    if (cart.length === 0) {
        cartItems.innerHTML = "<p>Your cart is empty!</p>";

        if (cartTotal) cartTotal.innerText = "₹0";

        return;
    }

    cartItems.innerHTML = cart.map((item, index) => `
        <div class="cart-item">

            <img
                src="${item.image}"
                alt="${item.name}"
                onerror="this.src='https://placehold.co/100x100?text=Product'"
            >

            <div class="cart-item-info">

                <h4>${item.name}</h4>

                <p>Size: ${item.size || "One Size"}</p>

                <p>Colour: ${item.color || "Blue"}</p>

                <p>${formatPrice(item.price)}</p>

                <div class="quantity-controls">

                    <button type="button"
                        onclick="changeQuantity(${index}, -1)">-</button>

                    <span>${item.quantity}</span>

                    <button type="button"
                        onclick="changeQuantity(${index}, 1)">+</button>

                </div>

                <button type="button"
                    class="remove-btn"
                    onclick="removeItem(${index})">
                    Remove
                </button>

            </div>
        </div>
    `).join("");

    const total = cart.reduce(
        (sum, item) =>
            sum + Number(item.price) * Number(item.quantity),
        0
    );

    if (cartTotal) cartTotal.innerText = formatPrice(total);
}

// =========================================
// 13. CHANGE QUANTITY
// =========================================

function changeQuantity(index, amount) {
    if (!cart[index]) return;

    cart[index].quantity += amount;

    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }

    updateCart();
}

// =========================================
// 14. REMOVE PRODUCT
// =========================================

function removeItem(index) {
    if (index < 0 || index >= cart.length) return;

    cart.splice(index, 1);
    updateCart();
}

// =========================================
// 15. OPEN / CLOSE CART
// =========================================

function toggleCart() {
    const cartSection = document.getElementById("cart-section");

    if (!cartSection) return;

    cartSection.classList.toggle("active");
}

// =========================================
// 16. CATEGORY SELECTION
// =========================================

function selectCategory(category) {
    const categorySelect = document.getElementById("category");

    if (categorySelect) {
        categorySelect.value = category;
    }

    closeProductDetails();
    filterProducts();
}

// =========================================
// 17. SEARCH, FILTER AND SORT
// =========================================

function filterProducts() {
    const searchInput = document.getElementById("search");
    const categorySelect = document.getElementById("category");
    const sortSelect = document.getElementById("sort");

    const searchValue = searchInput
        ? searchInput.value.toLowerCase().trim()
        : "";

    const categoryValue = categorySelect
        ? categorySelect.value
        : "All";

    const sortValue = sortSelect
        ? sortSelect.value
        : "";

    let filtered = products.filter(product => {
        const matchesSearch =
            product.name.toLowerCase().includes(searchValue) ||
            product.category.toLowerCase().includes(searchValue);

        const matchesCategory =
            categoryValue === "All" ||
            product.category === categoryValue;

        return matchesSearch && matchesCategory;
    });

    if (sortValue === "low" || sortValue === "low-to-high") {
        filtered.sort((a, b) => a.price - b.price);
    }

    if (sortValue === "high" || sortValue === "high-to-low") {
        filtered.sort((a, b) => b.price - a.price);
    }

    if (sortValue === "name") {
        filtered.sort((a, b) => a.name.localeCompare(b.name));
    }

    displayProducts(filtered);
}

document.getElementById("search")
    ?.addEventListener("input", filterProducts);

document.getElementById("category")
    ?.addEventListener("change", filterProducts);

document.getElementById("sort")
    ?.addEventListener("change", filterProducts);

// =========================================
// 18. CHECKOUT
// =========================================

function openCheckout() {
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    const checkoutModal = document.getElementById("checkout-modal");

    if (checkoutModal) {
        checkoutModal.classList.add("active");
    }
}

function closeCheckout() {
    const checkoutModal = document.getElementById("checkout-modal");

    if (checkoutModal) {
        checkoutModal.classList.remove("active");
    }
}

// =========================================
// 19. PAYMENT METHOD SELECTION
// =========================================

function updatePaymentDetails() {
    const selectedPayment = document.querySelector(
        'input[name="payment"]:checked'
    );

    const paymentExtra = document.getElementById("payment-extra");

    if (!paymentExtra) return;

    if (!selectedPayment) {
        paymentExtra.innerHTML = "";
        return;
    }

    if (selectedPayment.value === "COD") {
        paymentExtra.innerHTML = `
            <p>Cash on Delivery selected.</p>
            <small>Pay when your order is delivered.</small>
        `;
    } else if (selectedPayment.value === "UPI") {
        paymentExtra.innerHTML = `
            <p>UPI / Google Pay Demo Payment</p>
            <small>No real money will be transferred.</small>
        `;
    } else if (selectedPayment.value === "Card") {
        paymentExtra.innerHTML = `
            <p>Debit / Credit Card Demo Payment</p>
            <small>Demo payment only. Do not enter real card details.</small>
        `;
    }
}

document.querySelectorAll('input[name="payment"]').forEach(option => {
    option.addEventListener("change", updatePaymentDetails);
});

// =========================================
// 20. PLACE ORDER
// =========================================

const checkoutForm = document.getElementById("checkout-form");

if (checkoutForm) {
    checkoutForm.addEventListener("submit", function(event) {
        event.preventDefault();

        if (cart.length === 0) {
            alert("Your cart is empty!");
            return;
        }

        const customerName = document.getElementById("customer-name");
        const customerEmail = document.getElementById("customer-email");
        const customerPhone = document.getElementById("customer-phone");
        const customerAddress = document.getElementById("customer-address");

        const selectedPayment = document.querySelector(
            'input[name="payment"]:checked'
        );

        if (
            !customerName ||
            !customerEmail ||
            !customerPhone ||
            !customerAddress
        ) {
            alert("Checkout form fields are missing!");
            return;
        }

        if (!selectedPayment) {
            alert("Please select a payment method!");
            return;
        }

        const paymentMethod = selectedPayment.value;

        const paymentStatus =
            paymentMethod === "COD"
                ? "Pending - Cash on Delivery"
                : "Paid (Demo Only)";

        const total = cart.reduce(
            (sum, item) =>
                sum + Number(item.price) * Number(item.quantity),
            0
        );

        const orderId = "PRS" + Date.now();

        const order = {
            orderId: orderId,
            customerName: customerName.value,
            customerEmail: customerEmail.value,
            customerPhone: customerPhone.value,
            customerAddress: customerAddress.value,
            items: [...cart],
            total: total,
            paymentMethod: paymentMethod,
            paymentStatus: paymentStatus,
            orderStatus: "Confirmed",
            date: new Date().toLocaleString()
        };

        let orders = JSON.parse(
            localStorage.getItem("shoppingOrders")
        ) || [];

        orders.push(order);

        localStorage.setItem(
            "shoppingOrders",
            JSON.stringify(orders)
        );

        cart = [];
        updateCart();

        const customerNameValue = customerName.value;

        closeCheckout();
        checkoutForm.reset();
        updatePaymentDetails();

        const successMessage =
            document.getElementById("success-message");

        if (successMessage) {
            successMessage.innerHTML = `
                <h2>🎉 Order Placed Successfully!</h2>
                <p>Thank you, ${customerNameValue}!</p>
                <hr>
                <p><b>Order ID:</b> ${orderId}</p>
                <p><b>Total Amount:</b> ${formatPrice(total)}</p>
                <p><b>Payment Method:</b> ${paymentMethod}</p>
                <p><b>Payment Status:</b> ${paymentStatus}</p>
                <p><b>Order Status:</b> Confirmed</p>
                <p>Thank you for shopping with Prishya ❤️</p>
            `;

            successMessage.classList.add("show");

            setTimeout(() => {
                successMessage.classList.remove("show");
            }, 8000);
        } else {
            alert("Order placed successfully! Order ID: " + orderId);
        }
    });
}

// =========================================
// 21. INITIAL WEBSITE LOADING
// =========================================

displayProducts(products);
updateCart();
updatePaymentDetails();

console.log("Prishya Shopping Website Loaded Successfully!");
console.log("Total Products:", products.length);
