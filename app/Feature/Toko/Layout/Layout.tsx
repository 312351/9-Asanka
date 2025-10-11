import Header from "@/UI/header/Header";
import Image from "next/image";
import Banner from "./Banner";
import Display1 from "./Display1";
import ItemAdd from "./ScrollNext/ItemAdd(Admin)/Layout/Item-Show";

const LayoutToko = () => {
    return(
        <div className="bg-white w-full min-h-[75vh]">
            <Header/>
            <Banner/>
            <div className="max-w-[1080px] mx-auto min-h-[50vh] px-3 py-5">
               <Display1/>
               <ItemAdd/>
            </div>
        </div>
    )
}
export default LayoutToko;