import { useState } from 'react';
import { useEffect } from 'react';

const Prices = () =>
{
    const [products, setProducts] = useState([]);
    
    useEffect(() => {
        (async () => {
            try {
                const response = await fetch('https://dummyjson.com/products?limit=20');
                const result = await response.json();

                setProducts(result.products);
                console.log(result.products);
            } catch (err)
            {
                console.error(err);
            }
        })();
    }, []);

    return (
        <>
            <h1>Products</h1>

            {products.map((product) => {
                return (
                    <div key={product.id}>
                    <li><a><h4>{product.title}</h4></a></li>
                    <img src={product.thumbnail}></img>
                    <li><i>${product.price}</i></li>
                    </div>
                )
            })}
        </>
    )
}

export default Prices;