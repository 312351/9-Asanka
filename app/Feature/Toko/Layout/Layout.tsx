import Header from "@/UI/header/Header";
import Banner from "./Banner";
import BannerList from "@/app/Feature/Toko/Layout/index"

const LayoutToko = () => {
    return(
        <div className="bg-white w-full min-h-[75vh]">
            <Header/>
            <Banner/>
            <BannerList/>
        </div>
    )
}
export default LayoutToko;