import Header from './Headar.jsx'
import { LuCalendarSearch } from "react-icons/lu";
import { PiBracketsCurlyBold } from "react-icons/pi";
import { BiSolidTimer  } from "react-icons/bi";
import { TfiPencilAlt } from "react-icons/tfi";
import { SlDocs } from "react-icons/sl";
import { GiResize } from "react-icons/gi";
import { MdEditDocument , MdDocumentScanner  } from "react-icons/md";
import { HiColorSwatch } from "react-icons/hi";
import { BsGrid1X2Fill } from "react-icons/bs";
import { FcBrokenLink } from "react-icons/fc";
import { IoTerminal } from "react-icons/io5";
export default function Sectionoun() {
    return (
        <>
            <div className='w-full  bg-gradient-to-b from-[#04091B] to-[#091540] flex  items-center justify-center'>
                <section className=" container">
                    <Header />
                    <div className='mt-5 p-14'>
                        <div className='flex items-center  md:justify-between  flex-wrap gap-5 ' >
                            <h1 className='text-4xl text-blue-50'>Extensions List</h1>
                            <div className='flex gap-2'>
                                <button className='bg-[#F25C54] p-2.5 rounded-2xl' >All</button>
                                <button className='bg-[#2F364B] p-2.5 rounded-2xl text-zinc-50 cursor-pointer hover:bg-amber-50 hover:text-black ' >Active</button>
                                <button className='bg-[#2F364B] p-2.5 rounded-2xl text-zinc-50 cursor-pointer hover:bg-amber-50 hover:text-black ' >Inactive</button>

                            </div>
                        </div>
                        <div className=' mt-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4'>
                            <div className='h-[200px] bg-[#202535] rounded-2xl p-4 '>
                                <div className='p-2 flex gap-2 items-center justify-center'>
                                    <div className='p-2 bg-[#BFD8BD] w-14 rounded-2xl  h-14 ' >
                                        <LuCalendarSearch className='text-4xl' />
                                    </div>
                                    <div className='p-2 ml-1'>
                                        <h6 className='text-zinc-50'>DevLens</h6>
                                        <p className='text-zinc-50'>Quickly inspect page layouts and visualize element boundaries.</p>
                                    </div>
                                </div>
                                <div className='p-2 mt-3 flex item items-center justify-between  ' >
                                    <button className='cursor-pointer text-amber-50 border border-[#535868] rounded-3xl  p-2 '>Remove</button>
                                    <label className="relative inline-flex items-center cursor-pointer">
                                        <input type="checkbox" className="sr-only peer" value="" />
                                        <div
                                            className="group peer bg-white rounded-full duration-300 w-16 h-8 ring-2 ring-red-500 after:duration-300 after:bg-red-500 peer-checked:after:bg-green-500 peer-checked:ring-green-500 after:rounded-full after:absolute after:h-6 after:w-6 after:top-1 after:left-1 after:flex after:justify-center after:items-center peer-checked:after:translate-x-8 peer-hover:after:scale-95"
                                        ></div>
                                    </label>
                                </div>
                            </div>
                            <div className='h-[200px] bg-[#202535] rounded-2xl  p-4'>
                                <div className='p-2 flex gap-2 items-center justify-center'>
                                    <div className='p-2 bg-[#A9D6E5] w-14  rounded-2xl h-14 ' >
                                        <PiBracketsCurlyBold className='text-4xl' />
                                    </div>
                                    <div className='p-2 ml-1'>
                                        <h6 className='text-zinc-50'>StyleSpy</h6>
                                        <p className='text-zinc-50'>Instantly analyze and copy CSS from any webpage element.</p>
                                    </div>
                                </div>
                                <div className='p-2 mt-3 flex item items-center justify-between  ' >
                                    <button className='text-amber-50 cursor-pointer border border-[#535868] rounded-3xl  p-2 '>Remove</button>
                                    <label className="relative inline-flex items-center cursor-pointer">
                                        <input type="checkbox" className="sr-only peer" value="" />
                                        <div
                                            className="group peer bg-white rounded-full duration-300 w-16 h-8 ring-2 ring-red-500 after:duration-300 after:bg-red-500 peer-checked:after:bg-green-500 peer-checked:ring-green-500 after:rounded-full after:absolute after:h-6 after:w-6 after:top-1 after:left-1 after:flex after:justify-center after:items-center peer-checked:after:translate-x-8 peer-hover:after:scale-95"
                                        ></div>
                                    </label>
                                </div>

                            </div>
                            <div className='h-[200px] bg-[#202535] rounded-2xl  p-4'>
                                <div className='p-2 flex gap-2 items-center justify-center'>
                                    <div className='p-2 bg-[#FFCFD2] w-14  rounded-2xl h-14 ' >
                                        <BiSolidTimer className='text-4xl' />
                                    </div>
                                    <div className='p-2 ml-1'>
                                        <h6 className='text-zinc-50'>SpeedBoost</h6>
                                        <p className='text-zinc-50'>Optimizes browser resource usage to accelerate page loading.</p>
                                    </div>
                                </div>
                                <div className='p-2 mt-3 flex item items-center justify-between  ' >
                                    <button className='text-amber-50 border cursor-pointer border-[#535868] rounded-3xl  p-2 '>Remove</button>
                                    <label className="relative inline-flex items-center cursor-pointer">
                                        <input type="checkbox" className="sr-only peer" value="" />
                                        <div
                                            className="group peer bg-white rounded-full duration-300 w-16 h-8 ring-2 ring-red-500 after:duration-300 after:bg-red-500 peer-checked:after:bg-green-500 peer-checked:ring-green-500 after:rounded-full after:absolute after:h-6 after:w-6 after:top-1 after:left-1 after:flex after:justify-center after:items-center peer-checked:after:translate-x-8 peer-hover:after:scale-95"
                                        ></div>
                                    </label>
                                </div>

                            </div>
                            <div className='h-[200px] bg-[#202535] rounded-2xl  p-4'>
                                <div className='p-2 flex gap-2 items-center justify-center'>
                                    <div className='p-2 bg-[#F1C0E8] w-14  rounded-2xl h-14 ' >
                                        <TfiPencilAlt className='text-4xl' />
                                    </div>
                                    <div className='p-2 ml-1'>
                                        <h6 className='text-zinc-50'>JSONWizard</h6>
                                        <p className='text-zinc-50'>Formats, validates, and prettifies JSON responses in-browser.</p>
                                    </div>
                                </div>
                                <div className='p-2 mt-3 flex item items-center justify-between  ' >
                                    <button className='text-amber-50 border cursor-pointer border-[#535868] rounded-3xl  p-2 '>Remove</button>
                                    <label className="relative inline-flex items-center cursor-pointer">
                                        <input type="checkbox" className="sr-only peer" value="" />
                                        <div
                                            className="group peer bg-white rounded-full duration-300 w-16 h-8 ring-2 ring-red-500 after:duration-300 after:bg-red-500 peer-checked:after:bg-green-500 peer-checked:ring-green-500 after:rounded-full after:absolute after:h-6 after:w-6 after:top-1 after:left-1 after:flex after:justify-center after:items-center peer-checked:after:translate-x-8 peer-hover:after:scale-95"
                                        ></div>
                                    </label>
                                </div>

                            </div>
                            <div className='h-[200px] bg-[#202535] rounded-2xl  p-4'>
                                <div className='p-2 flex gap-2 items-center justify-center'>
                                    <div className='p-2 bg-[#CFBAF0] w-14  rounded-2xl h-14 ' >
                                        <SlDocs className='text-4xl' />
                                    </div>
                                    <div className='p-2 ml-1'>
                                        <h6 className='text-zinc-50'>TabMaster Pro Pro</h6>
                                        <p className='text-zinc-50'>Organizes browser tabs into groups and sessions.</p>
                                    </div>
                                </div>
                                <div className='p-2 mt-3 flex item items-center justify-between  ' >
                                    <button className='text-amber-50 cursor-pointer border border-[#535868] rounded-3xl  p-2 '>Remove</button>
                                    <label className="relative inline-flex items-center cursor-pointer">
                                        <input type="checkbox" className="sr-only peer" value="" />
                                        <div
                                            className="group peer bg-white rounded-full duration-300 w-16 h-8 ring-2 ring-red-500 after:duration-300 after:bg-red-500 peer-checked:after:bg-green-500 peer-checked:ring-green-500 after:rounded-full after:absolute after:h-6 after:w-6 after:top-1 after:left-1 after:flex after:justify-center after:items-center peer-checked:after:translate-x-8 peer-hover:after:scale-95"
                                        ></div>
                                    </label>
                                </div>

                            </div>
                            <div className='h-[200px] bg-[#202535] rounded-2xl  p-4'>
                                <div className='p-2 flex gap-2 items-center justify-center'>
                                    <div className='p-2 bg-[#A3C4F3] w-14  rounded-2xl h-14 ' >
                                        <GiResize className='text-4xl' />
                                    </div>
                                    <div className='p-2 ml-1'>
                                        <h6 className='text-zinc-50'>ViewportBuddy Pro</h6>
                                        <p className='text-zinc-50'>Simulates various screen resolutions directly within the browser.</p>
                                    </div>
                                </div>
                                <div className='p-2 mt-3 flex item items-center justify-between  ' >
                                    <button className='text-amber-50  border border-[#535868] rounded-3xl  p-2 cursor-pointer '>Remove</button>
                                    <label className="relative inline-flex items-center cursor-pointer">
                                        <input type="checkbox" className="sr-only peer" value="" />
                                        <div
                                            className="group peer bg-white rounded-full duration-300 w-16 h-8 ring-2 ring-red-500 after:duration-300 after:bg-red-500 peer-checked:after:bg-green-500 peer-checked:ring-green-500 after:rounded-full after:absolute after:h-6 after:w-6 after:top-1 after:left-1 after:flex after:justify-center after:items-center peer-checked:after:translate-x-8 peer-hover:after:scale-95"
                                        ></div>
                                    </label>
                                </div>

                            </div>
                            <div className='h-[200px] bg-[#202535] rounded-2xl  p-4'>
                                <div className='p-2 flex gap-2 items-center justify-center'>
                                    <div className='p-2 bg-[#90DBF4] w-14  rounded-2xl h-14 ' >
                                        < MdEditDocument className='text-4xl' />
                                    </div>
                                    <div className='p-2 ml-1'>
                                        <h6 className='text-zinc-50'>Markup Notes </h6>
                                        <p className='text-zinc-50'>Enables annotation and notes directly onto webpages for collaborative debugging.</p>
                                    </div>
                                </div>
                                <div className='p-2 mt-3 flex item items-center justify-between  ' >
                                    <button className='text-amber-50  border border-[#535868] rounded-3xl  p-2 cursor-pointer '>Remove</button>
                                    <label className="relative inline-flex items-center cursor-pointer">
                                        <input type="checkbox" className="sr-only peer" value="" />
                                        <div
                                            className="group peer bg-white rounded-full duration-300 w-16 h-8 ring-2 ring-red-500 after:duration-300 after:bg-red-500 peer-checked:after:bg-green-500 peer-checked:ring-green-500 after:rounded-full after:absolute after:h-6 after:w-6 after:top-1 after:left-1 after:flex after:justify-center after:items-center peer-checked:after:translate-x-8 peer-hover:after:scale-95"
                                        ></div>
                                    </label>
                                </div>

                            </div>
                            <div className='h-[200px] bg-[#202535] rounded-2xl  p-4'>
                                <div className='p-2 flex gap-2 items-center justify-center'>
                                    <div className='p-2 bg-[#B8B8FF] w-14  rounded-2xl h-14 ' >
                                        <BsGrid1X2Fill  className='text-4xl' />
                                    </div>
                                    <div className='p-2 ml-1'>
                                        <h6 className='text-zinc-50'> GridGuides</h6>
                                        <p className='text-zinc-50'>Overlay customizable grids and alignment guides on any webpage.</p>
                                    </div>
                                </div>
                                <div className='p-2 mt-3 flex item items-center justify-between  ' >
                                    <button className='text-amber-50  border border-[#535868] rounded-3xl  p-2 cursor-pointer '>Remove</button>
                                    <label className="relative inline-flex items-center cursor-pointer">
                                        <input type="checkbox" className="sr-only peer" value="" />
                                        <div
                                            className="group peer bg-white rounded-full duration-300 w-16 h-8 ring-2 ring-red-500 after:duration-300 after:bg-red-500 peer-checked:after:bg-green-500 peer-checked:ring-green-500 after:rounded-full after:absolute after:h-6 after:w-6 after:top-1 after:left-1 after:flex after:justify-center after:items-center peer-checked:after:translate-x-8 peer-hover:after:scale-95"
                                        ></div>
                                    </label>
                                </div>

                            </div>
                            <div className='h-[200px] bg-[#202535] rounded-2xl  p-4'>
                                <div className='p-2 flex gap-2 items-center justify-center'>
                                    <div className='p-2 bg-[#98F5E1] w-14  rounded-2xl h-14 ' >
                                        <HiColorSwatch  className='text-4xl' />
                                    </div>
                                    <div className='p-2 ml-1'>
                                        <h6 className='text-zinc-50'> Palette Picker </h6>
                                        <p className='text-zinc-50'>Instantly extracts color palettes from any webpage.</p>
                                    </div>
                                </div>
                                <div className='p-2 mt-3 flex item items-center justify-between  ' >
                                    <button className='text-amber-50  border border-[#535868] rounded-3xl  p-2 cursor-pointer '>Remove</button>
                                    <label className="relative inline-flex items-center cursor-pointer">
                                        <input type="checkbox" className="sr-only peer" value="" />
                                        <div
                                            className="group peer bg-white rounded-full duration-300 w-16 h-8 ring-2 ring-red-500 after:duration-300 after:bg-red-500 peer-checked:after:bg-green-500 peer-checked:ring-green-500 after:rounded-full after:absolute after:h-6 after:w-6 after:top-1 after:left-1 after:flex after:justify-center after:items-center peer-checked:after:translate-x-8 peer-hover:after:scale-95"
                                        ></div>
                                    </label>
                                </div>

                            </div>
                            <div className='h-[200px] bg-[#202535] rounded-2xl  p-4'>
                                <div className='p-2 flex gap-2 items-center justify-center'>
                                    <div className='p-2 bg-[#A3C4F3] w-14  rounded-2xl h-14 ' >
                                        <FcBrokenLink className='text-4xl' />
                                    </div>
                                    <div className='p-2 ml-1'>
                                        <h6 className='text-zinc-50'> LinkChecker </h6>
                                        <p className='text-zinc-50'> Scans and highlights broken links on any page. </p>
                                    </div>
                                </div>
                                <div className='p-2 mt-3 flex item items-center justify-between  ' >
                                    <button className='text-amber-50  border border-[#535868] rounded-3xl  p-2 cursor-pointer '>Remove</button>
                                    <label className="relative inline-flex items-center cursor-pointer">
                                        <input type="checkbox" className="sr-only peer" value="" />
                                        <div
                                            className="group peer bg-white rounded-full duration-300 w-16 h-8 ring-2 ring-red-500 after:duration-300 after:bg-red-500 peer-checked:after:bg-green-500 peer-checked:ring-green-500 after:rounded-full after:absolute after:h-6 after:w-6 after:top-1 after:left-1 after:flex after:justify-center after:items-center peer-checked:after:translate-x-8 peer-hover:after:scale-95"
                                        ></div>
                                    </label>
                                </div>

                            </div>
                            <div className='h-[200px] bg-[#202535] rounded-2xl  p-4'>
                                <div className='p-2 flex gap-2 items-center justify-center'>
                                    <div className='p-2 bg-[#8EECF5] w-14  rounded-2xl h-14 ' >
                                        <MdDocumentScanner className='text-4xl' />
                                    </div>
                                    <div className='p-2 ml-1'>
                                        <h6 className='text-zinc-50'> DOM Snapshot </h6>
                                        <p className='text-zinc-50'> Capture and export DOM structures quickly.</p>
                                    </div>
                                </div>
                                <div className='p-2 mt-3 flex item items-center justify-between  ' >
                                    <button className='text-amber-50  border border-[#535868] rounded-3xl  p-2 cursor-pointer '>Remove</button>
                                    <label className="relative inline-flex items-center cursor-pointer">
                                        <input type="checkbox" className="sr-only peer" value="" />
                                        <div
                                            className="group peer bg-white rounded-full duration-300 w-16 h-8 ring-2 ring-red-500 after:duration-300 after:bg-red-500 peer-checked:after:bg-green-500 peer-checked:ring-green-500 after:rounded-full after:absolute after:h-6 after:w-6 after:top-1 after:left-1 after:flex after:justify-center after:items-center peer-checked:after:translate-x-8 peer-hover:after:scale-95"
                                        ></div>
                                    </label>
                                </div>

                            </div>
                            <div className='h-[200px] bg-[#202535] rounded-2xl  p-4'>
                                <div className='p-2 flex gap-2 items-center justify-center'>
                                    <div className='p-2 bg-[#A3C4F3] w-14  rounded-2xl h-14 ' >
                                        <IoTerminal className='text-4xl' />
                                    </div>
                                    <div className='p-2 ml-1'>
                                        <h6 className='text-zinc-50'> ConsolePlus </h6>
                                        <p className='text-zinc-50'> Enhanced developer console with advanced filtering and logging. </p>
                                    </div>
                                </div>
                                <div className='p-2 mt-3 flex item items-center justify-between  ' >
                                    <button className='text-amber-50  border border-[#535868] rounded-3xl  p-2 cursor-pointer '>Remove</button>
                                    <label className="relative inline-flex items-center cursor-pointer">
                                        <input type="checkbox" className="sr-only peer" value="" />
                                        <div
                                            className="group peer bg-white rounded-full duration-300 w-16 h-8 ring-2 ring-red-500 after:duration-300 after:bg-red-500 peer-checked:after:bg-green-500 peer-checked:ring-green-500 after:rounded-full after:absolute after:h-6 after:w-6 after:top-1 after:left-1 after:flex after:justify-center after:items-center peer-checked:after:translate-x-8 peer-hover:after:scale-95"
                                        ></div>
                                    </label>
                                </div>

                            </div>
                            
                        </div>
                    </div>
                </section>
            </div>
        </>
    )
}