import Navbar from "../Components/Navbar";
import { useEffect, useState } from "react";
import Sidebar from "../Components/Sidebar";
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../../store";
import type { User } from "../Types/type";
import { fetchUsers } from "../Hooks/userRducer";

export default function Dashboard() {
    const dispatch = useDispatch()
    const { users } = useSelector((state: RootState) => state.user)
    const [show, setShow] = useState<boolean>(false)

    const showSidebar = () => {
        try {
            setShow(true)
        } catch (error) {
            console.error(error);
        }
    }
    useEffect(() => {
        dispatch(fetchUsers())
    },[dispatch])

    return (
        <div className="bg-background w-screen h-screen  ">
            <div onMouseEnter={showSidebar} className=" w-0.5 h-screen fixed">
                {show && <div onMouseLeave={() => setShow(false)}>
                    <Sidebar isActive={'dashboard'} />
                </div>}
            </div>
            <div className="">
                <Navbar />
            </div>
            <div className="px-10 py-20 ">
                <h1 className="text-blue-500 text-5xl font-bold mb-8">Homepage</h1>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                    {users.length > 0 &&
                        users.map((user: User, i: number) => (
                            <div
                                key={i}
                                className="p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition"
                            >
                                <p className="font-bold text-lg">{user.name}</p>
                                <p className="text-gray-600">@{user.username}</p>
                                <p className="text-gray-800">{user.email}</p>
                            </div>
                        ))}
                </div>
            </div>


        </div>
    )
}