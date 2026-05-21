const products = [
  {
    id: "1",
    name: "Riding Jacket Pro Biker",
    price: 2999,
    category: "Jackets",
    images: [
    "https://openroad.in/wp-content/uploads/2024/03/Axor-Diva-Black-Black-red-Lady-Riding-Jacket-2.webp",
    "https://htrzmodz.com/cdn/shop/files/DivaBlackRed4_765x_8ad38c7e-4ebd-4d4f-b877-e6f6b27bcccc_1024x.webp?v=1738135957",
    "https://axorhelmets.com/cdn/shop/files/DivaBlackRed2.jpg?v=1687668699",
    "https://bikesterglobal.com/cdn/shop/files/3-265.png?v=1755962866&width=1445"
  ]
  },
  {
    id: "2",
    name: "Steelbird Full Face Helmet",
    price: 1499,
    category: "Helmets",
    image: "https://m.media-amazon.com/images/I/71Z9P9qF4ML._SL1500_.jpg",
  },
  {
    id: "3",
    name: "Motorcycle Riding Gloves",
    price: 799,
    category: "Accessories",
    image: "https://m.media-amazon.com/images/I/61X0k2C6RHL._SL1500_.jpg",
  },
  {
    id: "4",
    name: "Auxiliary Fog Lights LED",
    price: 1999,
    category: "Lights",
    image: "https://m.media-amazon.com/images/I/71dS9kK1FYL._SL1500_.jpg",
  },
  {
    id: "5",
    name: "Rear View Mirror Set",
    price: 499,
    category: "Accessories",
    image: "https://m.media-amazon.com/images/I/61h5L9p5kYL._SL1500_.jpg",
  },
  {
    id: "6",
    name: "Top Box Storage 45L",
    price: 3999,
    category: "Storage",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQv7RccX5lpJvgG12Duwe2hqg1Na71ebja8cQ&s",
  },
  {
    id: "7",
    name: "Mobile Holder Bike Mount",
    price: 299,
    category: "Accessories",
    image: "https://m.media-amazon.com/images/I/61LtuGzXeaL._SL1500_.jpg",
  },
  {
    id: "8",
    name: "Crash Guard Engine Protector",
    price: 2499,
    category: "Protection",
    image: "https://m.media-amazon.com/images/I/61x7cX7+YwL._SL1500_.jpg",
  },
  {
    id: "9",
    name: "Tail Light LED",
    price: 699,
    category: "Lights",
    image: "https://m.media-amazon.com/images/I/71M9kZQ+QkL._SL1500_.jpg",
  },
  {
    id: "10",
    name: "Helmet Visor Anti Fog",
    price: 299,
    category: "Helmets",
    image: "https://m.media-amazon.com/images/I/61ZkKz7bXGL._SL1500_.jpg",
  },
  {
  id: "11",
  name: "Metal Crash Guard",
  price: 1999,
  category: "Metal Products",
  image: "https://m.media-amazon.com/images/I/61x7cX7+YwL._SL1500_.jpg",
},
{
  id: "12",
  name: "Bike Top Box",
  price: 3999,
  category: "Top Box",
  image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQv7RccX5lpJvgG12Duwe2hqg1Na71ebja8cQ&s",
},
{
  id: "13",
  name: "Jerry Can Fuel Tank",
  price: 899,
  category: "Jerry Can",
  image: "https://m.media-amazon.com/images/I/71dS9kK1FYL._SL1500_.jpg",
},

{
  id: "14",
  name: "Fog Lights LED",
  price: 1599,
  category: "Foglight",
  image: "https://m.media-amazon.com/images/I/71dS9kK1FYL._SL1500_.jpg",
},
{
  id: "15",
  name: "Bike Mirror Set",
  price: 499,
  category: "Mirror",
  image: "https://m.media-amazon.com/images/I/61h5L9p5kYL._SL1500_.jpg",
},
{
  id: "16",
  name: "BMC Air Filter",
  price: 5499,
  oldPrice: 5999,
  category: "airfilter",
  brand: "BMC",
  image: "https://www.bmcairfilters.com/sites/default/files/products/FBTW100-140.jpg",
  discount: 25,
  stock: "instock"
},
{
  id: "17",
  name: "DIA Air Filter",
  price: 5499,
  oldPrice: 5999,
  category: "airfilter",
  brand: "BMC",
  image: "https://swastikfabs.in/image/cache/catalog/BMC-ADDIA-85-150-Air-Filter-for-Car-ADDIA85-150-38-1500x1363.jpeg.webp",
  discount: 25,
  stock: "instock"
},{
  id: "18",
  name: "HJG Fog Light",
  category: "auxiliarylight",   
  brand: "HJG",
  price: 1299,
  oldPrice: 1699,
  image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRkKZnFRTXXp0lk8vGaLRnxkffNJo10Gc49xg&s",

  discount: 24,       
  isNew: true,         
  warranty: "6 MONTH WARRANTY", 
  stock: "instock"    
}
,
  {
    id: "19",
    brand: "Kawasaki",
    name: "Ninja 300",
    image: "https://m.media-amazon.com/images/I/71c7-154VDL._AC_UF1000,1000_QL80_.jpg",
    price: 320000,
    category: "bike"
  },
  {
    id: "20",
    brand: "KTM",
    name: "Duke 200",
    image: "/images/ktm-duke.png",
    price: 200000,
    category: "bike"
  },
  {
    id: "21",
    brand: "KTM",
    name: "RC 200",
    image: "/images/ktm-rc.png",
    price: 220000,
    category: "bike"
  },
  {
    id: "22",
    brand: "Hero",
    name: "Splendor Plus",
    image: "/images/hero-splendor.png",
    price: 90000,
    category: "bike"
  },
  {
    id: "23",
    brand: "Hero",
    name: "Xtreme 160R",
    image: "/images/hero-xtreme.png",
    price: 130000,
    category: "bike"
  },
  {
    id: "24",
    brand: "Royal Enfield",
    name: "Classic 350",
    image: "/images/royal-classic.png",
    price: 210000,
    category: "bike"
  },
  {
    id: "25",
    brand: "Royal Enfield",
    name: "Hunter 350",
    image: "/images/royal-hunter.png",
    price: 190000,
    category: "bike"
  },
  {
    id: "26",
    brand: "Honda",
    name: "Hornet 2.0",
    image: "/images/honda-hornet.png",
    price: 140000,
    category: "bike"
  },
  {
    id: "27",
    brand: "Honda",
    name: "CBR 250R",
    image: "/images/honda-cbr.png",
    price: 230000,
    category: "bike"
  },
  {
    id: "28",
    brand: "Suzuki",
    name: "Gixxer",
    image: "/images/suzuki-gixxer.png",
    price: 140000,
    category: "bike"
  },
  {
    id: "29",
    brand: "Suzuki",
    name: "Gixxer SF",
    image: "/images/suzuki-gixxer-sf.png",
    price: 160000,
    category: "bike"
  }

];


export default products;
