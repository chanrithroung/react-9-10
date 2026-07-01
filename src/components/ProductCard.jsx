import { ShoppingCart, Star } from 'lucide-react';
export default function ProductCard() {

    const title =`Apple MacBook Pro 14.2" M5 chip with 10 CPU & 10 GPU, 24GB, 1TB SSD`;
    const description = [
        `CPU: Apple M5 chip 10-core`,
        `OS: macOS`,
        `RAM: 24GB unified memory`,
        `Storage: 1TB SSD`,
        `Graphic: Integrated 10-core GPU`,
        `Display: 14.2-inch (3024-by-1964)`
    ]
    const price = 2179;
    const productCode = "LMP-2367";
    const inStock = true;
    const star = 3;

    return(
        <div className="w-72 bg-white shadow-md rounded-md">
            <figure>
                <img src="https://s3.ap-southeast-1.amazonaws.com/uploads-store/uploads/all/WMeYQmuQqwawHJn4VEKbAaEujAPYGcucqPvXCt8B.png" alt="Product Image" />
            </figure>
            <figcaption className="p-4">
                <div>
                    <span className="font-bold text-xl">${price.toLocaleString("en-US")}</span>
                    <div className='flex justify-between'>
                        <span>{productCode}</span>
                        <span>
                            <ShoppingCart />
                        </span>
                    </div>
                </div>
 
                <div className='mt-5 flex justify-between items-center'>
                    <ul className='flex gap-2'>
                        {Array.from({length: star}).map( s => <li id={s}> <Star className='text-yellow-500 font-bold' /> </li>)}
                        {Array.from({length: 4 - star}).map( s => <li id={s}> <Star /> </li>)}
                    </ul>

                    <span  className={inStock?'font-bold p-2 rounded-sm bg-green-100 text-green-600' : 'font-bold p-2 rounded-sm bg-red-100 text-red-600'}>
                        {inStock?"In Stock": "Out of Stock"}
                    </span>
                </div>

                <div className='mt-3'>
                    <h3 className='font-bold text-base'>{title}</h3>
                    <hr />
                    <div className='mt-3'>
                        {description.map( des => <p>-{des}</p> )}
                    </div>
                </div>

            </figcaption>
        </div>
    )
}