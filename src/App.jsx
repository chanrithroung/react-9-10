import ProductCard from "./components/ProductCard";
const products = [
   {
        id: 1,
        title : `Apple MacBook Pro 14.2" M5 chip with 10 CPU & 10 GPU, 24GB, 1TB SSD`,
        description: [
            `CPU: Apple M5 chip 10-core`,
            `OS: macOS`,
            `RAM: 24GB unified memory`,
            `Storage: 1TB SSD`,
            `Graphic: Integrated 10-core GPU`,
            `Display: 14.2-inch (3024-by-1964)`
        ],
        image: `https://s3.ap-southeast-1.amazonaws.com/uploads-store/uploads/all/WMeYQmuQqwawHJn4VEKbAaEujAPYGcucqPvXCt8B.png`,
        price: 2179,
        productCode: "LMP-2367",
        inStock: true,
        rating: 2,
   },
   {
        id: 2,
        title : `Apple MacBook Pro 14.2" M5 chip with 10 CPU & 10 GPU, 24GB, 1TB SSD`,
        description: [
            `CPU: Apple M5 chip 10-core`,
            `OS: macOS`,
            `RAM: 24GB unified memory`,
            `Storage: 1TB SSD`,
            `Graphic: Integrated 10-core GPU`,
            `Display: 14.2-inch (3024-by-1964)`
        ],
        image: `https://s3.ap-southeast-1.amazonaws.com/uploads-store/uploads/all/I9IBxtNJbz0whbLXbExk38dK08tRilTGKkYNlsA3.png`,
        price: 3179,
        productCode: "LMP-2367",
        inStock: true,
        rating: 3,
   },
   {
        id: 3,
        title : `Apple MacBook Pro 14.2" M5 chip with 10 CPU & 10 GPU, 24GB, 1TB SSD`,
        description: [
            `CPU: Apple M5 chip 10-core`,
            `OS: macOS`,
            `RAM: 24GB unified memory`,
            `Storage: 1TB SSD`,
            `Graphic: Integrated 10-core GPU`,
            `Display: 14.2-inch (3024-by-1964)`
        ],
        image: `https://s3.ap-southeast-1.amazonaws.com/uploads-store/uploads/all/Wqu1LaiNpnKEYs2lU0hX6NLakAtbf1RDlJq7PXsB.png`,
        price: 2179,
        productCode: "LMP-2367",
        inStock: true,
        rating: 4,
   },
   {
        id: 4,
        title : `Apple MacBook Pro 14.2" M5 chip with 10 CPU & 10 GPU, 24GB, 1TB SSD`,
        description: [
            `CPU: Apple M5 chip 10-core`,
            `OS: macOS`,
            `RAM: 24GB unified memory`,
            `Storage: 1TB SSD`,
            `Graphic: Integrated 10-core GPU`,
            `Display: 14.2-inch (3024-by-1964)`
        ],
        image: `https://s3.ap-southeast-1.amazonaws.com/uploads-store/uploads/all/84la7wSTFWuKHZWVgSxywkCAeeXY0kkwo5T5e2IV.png`,
        price: 2179,
        productCode: "LMP-2367",
        inStock: true,
        rating: 2,
   },
   {
        id: 5,
        title : `Apple MacBook Pro 14.2" M5 chip with 10 CPU & 10 GPU, 24GB, 1TB SSD`,
        description: [
            `CPU: Apple M5 chip 10-core`,
            `OS: macOS`,
            `RAM: 24GB unified memory`,
            `Storage: 1TB SSD`,
            `Graphic: Integrated 10-core GPU`,
            `Display: 14.2-inch (3024-by-1964)`
        ],
        image: `https://s3.ap-southeast-1.amazonaws.com/uploads-store/uploads/all/Yb1piHv3Ljfc43LlYe0RK1LxwL1WUZ1jpXqstxho.png`,
        price: 2179,
        productCode: "LMP-2367",
        inStock: true,
        rating: 2,
   }
];


function App() {
    return(
        <div className="h-screen flex items-center justify-center bg-gray-100 gap-3">   
            {products.map(product => <ProductCard key={product.id} {...product} /> )}
        </div>
    )
}

export default App;