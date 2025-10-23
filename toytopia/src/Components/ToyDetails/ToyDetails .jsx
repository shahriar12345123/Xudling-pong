import { useLoaderData, useParams } from "react-router";
import { FaStar } from "react-icons/fa";
import { FaCheckCircle } from "react-icons/fa";
import { FaDollarSign } from "react-icons/fa";


const ToyDetails = () => {
    const { id } = useParams();
    const data = useLoaderData();
    console.log("id", id);

    const toy = data.find((item) => item.toyId  === parseInt(id));


    if (!toy) {
        return <h2 className="text-center text-red-600 mt-20">Toy not found!</h2>;
    }

    return (
        <div className="flex flex-col md:flex-row gap-8 items-center justify-center p-10 bg-[#fff8e6] min-h-screen">
            <img
                src={toy.pictureURL}
                alt={toy.name}
                className="w-[300px] h-[300px] object-contain"
            />
            <div className="space-y-3 max-w-md">
                <h1 className="text-3xl font-bold text-gray-800">{toy.toyName}</h1>
                <p className="text-gray-600">{toy.description
}</p>

                <div className="flex items-center gap-4 mt-3">
                    <span className="flex items-center gap-1 text-yellow-500">
                        <FaStar /> {toy.rating}
                    </span>
                    <span className="flex items-center gap-1 text-green-600">
                        <FaCheckCircle /> {toy.availableQuantity}
                    </span>
                    <span className="flex items-center gap-1 text-[#3a9f3a]">
                        <FaDollarSign /> {toy.price}
                    </span>
                </div>

                <form className="space-y-3 mt-5">
                    <input
                        type="text"
                        placeholder="Name"
                        className="w-full p-2 border rounded-md"
                    />
                    <input
                        type="email"
                        placeholder="Email"
                        className="w-full p-2 border rounded-md"
                    />
                    <button className="bg-red-600 text-white w-full py-2 rounded-md hover:bg-red-700">
                        Try Now
                    </button>
                </form>
            </div>
        </div>
    );
};

export default ToyDetails;
