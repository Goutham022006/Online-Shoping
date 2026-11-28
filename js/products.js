// Product catalogue. Keeping data separate from rendering makes filtering and sorting easier.
window.PRODUCTS = [
  {
    "id": 1,
    "name": "Smart Watch",
    "price": 100,
    "image": "https://d2xamzlzrdbdbn.cloudfront.net/products/21bdaba1-f7ea-4803-9055-1758cbaadb1123080644_416x416.jpg",
    "category": "Electronics"
  },
  {
    "id": 2,
    "name": "Sunglasses",
    "price": 50,
    "image": "https://eyebuyclassic.com/cdn/shop/products/VintageSteampunkSquareSunglasses-17.jpg?v=1674749166&width=1445",
    "category": "Accessories"
  },
  {
    "id": 3,
    "name": "T-Shirt",
    "price": 25,
    "image": "https://chriscross.in/cdn/shop/files/ChrisCrossPlainNavyBlueT-Shirt.jpg?v=1695720154&width=2048",
    "category": "Clothing"
  },
  {
    "id": 4,
    "name": "Shirt",
    "price": 30,
    "image": "https://images-cdn.ubuy.co.in/65a1c94f1d13b77c3d5ae9c4-t-shirts-for-men-mens-summer-fashion.jpg",
    "category": "Clothing"
  },
  {
    "id": 5,
    "name": "Pants",
    "price": 40,
    "image": "https://cdn.shopify.com/s/files/1/1080/7430/files/FieldPants-Main-Tussock-RGB_54e84f7e-0b62-46cf-86e4-d21c1c9a73b0.jpg?v=1710449044",
    "category": "Clothing"
  },
  {
    "id": 6,
    "name": "Headset",
    "price": 75,
    "image": "https://www.cherry-world.com/media/catalog/product/cache/661c0bae3bb54b88fbb1b415a9d390cb/x/t/xtrfy-h2-front_black_web.jpg",
    "category": "Electronics"
  },
  {
    "id": 7,
    "name": "Smart Watch 2",
    "price": 120,
    "image": "https://images-cdn.ubuy.co.in/633b12488d2edc65997f4c1f-smart-watch-bluetooth-smartwatch-touch.jpg",
    "category": "Electronics"
  },
  {
    "id": 8,
    "name": "Sunglasses 2",
    "price": 55,
    "image": "https://fashionrazor.com/cdn/shop/products/0_POLARKING-Brand-Stylish-Steampunk-Metal-Frame-Polarized-Sunglasses-For-Men-Driving-Sun-Glasses-For-Traveling-Fishing_1_4f9e71d2-2803-47e3-906b-d1b61735165b_500x.jpg?v=1598089508",
    "category": "Accessories"
  },
  {
    "id": 9,
    "name": "Casual T-Shirt",
    "price": 28,
    "image": "https://i5.walmartimages.com/seo/Lake-Life-Funny-T-Shirt-X-Large-Dark-Gray-Heather_1440d2cf-b215-4960-be20-9154481c4905.7030e37773a13d97eda2af2e2f648f8e.jpeg?odnHeight=768&odnWidth=768&odnBg=FFFFFF",
    "category": "Clothing"
  },
  {
    "id": 10,
    "name": "Formal Shirt",
    "price": 35,
    "image": "https://bolesofboyle.com/cdn/shop/products/1653135995_003337_NAVY_1080x.jpg?v=1653136313",
    "category": "Clothing"
  },
  {
    "id": 11,
    "name": "Jeans",
    "price": 60,
    "image": "https://5.imimg.com/data5/MT/IX/KZ/SELLER-63099246/kids-stylish-jeans-250x250.jpg",
    "category": "Clothing"
  },
  {
    "id": 12,
    "name": "Wireless Headset",
    "price": 80,
    "image": "https://www.bhphotovideo.com/images/fb/logitech_g_981_001268_pro_x_2_wireless_1763227.jpg",
    "category": "Electronics"
  },
  {
    "id": 13,
    "name": "Smart Watch 3",
    "price": 150,
    "image": "https://www.maximawatches.com/cdn/shop/products/X142PBSB661001_62b2f73e-fff8-4468-b222-b59eb838c6eb.png?v=1651902208",
    "category": "Electronics"
  },
  {
    "id": 14,
    "name": "Sunglasses 3",
    "price": 45,
    "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRAGkgokQWkeIrVRPnZyhMWocf70GRzDiU9Xw&s",
    "category": "Accessories"
  },
  {
    "id": 15,
    "name": "Sports T-Shirt",
    "price": 30,
    "image": "https://shop.inkholic.in/wp-content/uploads/2021/12/RN1900.jpg",
    "category": "Clothing"
  },
  {
    "id": 16,
    "name": "Cotton Shirt",
    "price": 50,
    "image": "https://www.alayacotton.in/cdn/shop/products/ElegantSlimFitMenFullSleeveShirt_Tan_1ff9db35-d281-4054-8288-272449420a75.jpg?v=1655962467&width=1080",
    "category": "Clothing"
  },
  {
    "id": 17,
    "name": "Khaki Pants",
    "price": 70,
    "image": "https://hardwick.com/cdn/shop/files/730_KP03_KHAK_2048x2048_299cf1fd-eef8-4c51-b176-866d1cff61a4.jpg?v=1700579820",
    "category": "Clothing"
  },
  {
    "id": 18,
    "name": "Bluetooth Headset",
    "price": 90,
    "image": "https://m.media-amazon.com/images/I/61oXiDcwvPL._AC_UF1000,1000_QL80_.jpg",
    "category": "Electronics"
  },
  {
    "id": 19,
    "name": "Smart Watch 4",
    "price": 160,
    "image": "https://uk.myfirst.tech/cdn/shop/files/3727_Product-Cover-Image_R1-Purple.jpg?v=1690441108&width=533",
    "category": "Electronics"
  },
  {
    "id": 20,
    "name": "Designer Sunglasses",
    "price": 120,
    "image": "https://www.glassesindia.com/cdn/shop/products/IMG_20220313_132201.jpg?v=1647180658&width=823",
    "category": "Accessories"
  }
];
