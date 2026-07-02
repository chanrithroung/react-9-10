import { ShoppingCart, Star } from 'lucide-react';
export default function ProductCard({title, description, image, price, productCode, inStock, rating}) {
    return(
        <div className="w-72 bg-white shadow-md rounded-md">
            <figure>
                <img src={image} alt="Product Image" />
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
                        {Array.from({length: rating}).map( s => <li id={s}> <Star className='text-yellow-500 fill-yellow-500 font-bold' /> </li>)}
                        {Array.from({length: 4 - rating}).map( s => <li id={s}> <Star /> </li>)}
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