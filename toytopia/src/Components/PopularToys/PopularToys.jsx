import React from 'react';
import { FaStar } from "react-icons/fa";
import { Link, useLoaderData } from 'react-router';
const PopularToys = () => {

    const toys = useLoaderData();
    console.log(toys);
    return (
        <div>
            <div className="bg-[#fff9ef] py-12 px-6">
                <div className=' max-w-11/12 mx-auto'>
                    <h2 className="text-2xl font-bold text-gray-800 mb-6">Popular Toys</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-6 gap-6">
                        {toys.map((toy) => (
                            <div
                                key={toy.id}
                                className="bg-white rounded-xl py-4 shadow-md hover:shadow-lg transition  flex flex-col items-center p-0 "
                            >
                                <img
                                    src={toy.pictureURL}
                                    alt={toy.name}
                                    className=" w-28 h-28 mb-4 rounded-md object-cover"
                                />
                                <h3 className="text-lg font-semibold text-left text-gray-800">{toy.toyName}</h3>
                                <p className="text-gray-600 text-left">{toy.price}</p>
                                <div className="flex items-center gap-1 my-2 text-left">
                                    <FaStar className="text-yellow-400" />
                                    <span className="text-gray-700 font-medium">{toy.
                                        rating
                                    }</span>
                                </div>
                                <Link to={`/toys/${toy.toyId}`} className="mt-2 bg-[#ffe0b2] hover:bg-[#ffd699] text-gray-800 font-medium px-4 py-2 rounded-lg transition">
                                    View More
                                </Link>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PopularToys;