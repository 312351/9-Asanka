import Header from "@/UI/header/Header";
import Image from "next/image";
import Banner from "./Banner";
import Display1 from "./Display1";

const LayoutToko = () => {
    return(
        <div className="bg-white w-full min-h-[75vh]">
            <Header/>
            <Banner/>
            <div className="max-w-[1580px] mx-auto min-h-[50vh] bg-red-500 px-3 py-5">
               <Display1/>
            </div>
        </div>
    )
}
export default LayoutToko;