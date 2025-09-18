
import { useEffect, useState } from "react";
import Navbar from "../Components/Navbar";
import Sidebar from "../Components/Sidebar";
import { fetchProducts } from "../Hooks/userRducer";
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../../store";

export default function Project (){

  const [show, setShow] = useState<boolean>(false)
  const { product } = useSelector((state: RootState) => state.user)
  const dispatch = useDispatch()
    const showSidebar = ()=>{
        try {
            setShow(true)
        } catch (error) {
            console.error(error);
        }
    }




  useEffect(() => {
    dispatch(fetchProducts())
  }, []);
    return(
        <div className="bg-background w-screen h-screen  ">
            <div onMouseEnter={showSidebar}  className=" w-0.5 h-screen fixed">  
                {show&&<div onMouseLeave={()=>setShow(false)}>
                    <Sidebar isActive={'products'} />
                </div>}
            </div>
            <div className="">
                <Navbar />
            </div>
         <div className="px-6 py-20">
      <h1 className="text-4xl font-bold text-center text-blue-600 mb-8">
        Product Details
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
        {product.map((product) => (
          <div
            key={product.id}
            className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition"
          >
            <img
              src={product.image}
              alt={product.title}
              className="w-40 h-40 mx-auto object-contain"
            />
            <h2 className="font-bold text-lg mt-4">{product.title}</h2>
            <p className="text-gray-600 text-sm">{product.category}</p>
            <p className="text-gray-800 mt-2 line-clamp-2">{product.description}</p>
            <p className="text-green-600 font-bold mt-3">${product.price}</p>
            <button className="mt-4 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600">
              Buy Now
            </button>
          </div>
        ))}
      </div>
    </div>
    </div>
    )
}