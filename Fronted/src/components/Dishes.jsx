import React, { useEffect, useState } from 'react'
import { useCart } from '../context/CartContext';
function Dishes() {
    const { addToCart } = useCart();
    const [dishes, setDishes] = useState([]);

    useEffect(() => {
        fetch("http://localhost:8000/all-dish")
            .then(res => res.json())
            .then(data => setDishes(data))
            .catch(err => console.error(err));
    }, []);

    return (
        <div className="p-4">
            <h1 className="text-xl font-bold mb-4">All Dishes</h1>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {dishes.map((dish) => (
                    <div key={dish._id} className="border rounded-lg p-4 shadow-lg bg-white">
                        <img src={dish.image} alt={dish.name} className="w-full h-40 object-cover rounded-md" />
                        <h2 className="text-lg font-semibold mt-2">{dish.name}</h2>
                        <p className="text-gray-600">Price: Rs. {dish.price}</p>
                        <button
                            onClick={() => addToCart(dish)}
                            className="mt-2 bg-green-500 hover:bg-green-600 text-white py-1 px-3 rounded"
                        >
                            Add to cart
                        </button>                </div>
                ))}


            </div>
        </div>
    );
}
export default Dishes;
