import { SiOpenai } from "react-icons/si";
import { FaSun } from "react-icons/fa";

export default function Header() {
    return (
        <>
            <header className=" p-5 ">
                <div className="bg-[#202535] w-[100%] flex justify-between rounded-xl">
                <div className="flex gap-3 items-center justify-center p-3" >
                    <SiOpenai className=" text-4xl text-red-600 "/>
                    <h1 className=" text-4xl text-amber-50 ">Extensions</h1>
                </div>
                <div className="flex items-center justify-center p-3">
                    <FaSun className="text-4xl text-amber-50" />
                </div>
                </div>
                
            </header>
        </>
    )
}