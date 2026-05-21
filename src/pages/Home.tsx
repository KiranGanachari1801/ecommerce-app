import { useEffect, useState } from "react";
import CategoryBar from "../components/CategoryBar";
import Slider from "../components/Slider";
import OfferGrid from "../components/OfferGrid";
import OfferGridRed from "../components/OfferGridRed";
import Banner from "../components/Banner";
import Footer from "../components/Footer";
import productsData from "../data/products";
import RidingGears from "../components/RidingGears";
import AirFilterSection from "../components/AirFilterSection";
import AuxiliaryLightSection from "../components/AuxiliaryLightSection";
import ShopByBike from "../components/ShopByBike";
import BikeHotspots from "../components/BikeHotspots";

export default function Home({ search, setSearch }: any) {

  const [products, setProducts] = useState<any[]>([]);
 const [loading, setLoading] = useState(true);

  // ✅ LOAD LOCAL DATA
  useEffect(() => {
    setProducts(productsData);
    setLoading(false);
  }, []);

  // ✅ SAFE SEARCH
  const safeSearch = (search || "").toLowerCase().trim();

  // 🔍 FILTER
  const filtered = (products || []).filter((p: any) =>
    p.name?.toLowerCase().includes(safeSearch)
  );

  // 🧪 DEBUG
  console.log("Search:", safeSearch);
  console.log("Products:", products);
  console.log("Filtered:", filtered);
  console.log("productsData:", productsData);

  return (
    <div>

   
     <CategoryBar setSearch={setSearch} />
     <Banner/>
      
    <div className="page-container">
    <ShopByBike/>
    <Slider />
    <OfferGrid />
    <RidingGears/>
    <BikeHotspots/>
    <AirFilterSection/>
    <OfferGridRed />
    <AuxiliaryLightSection/>
  

    </div>
        <Footer />
     </div>
  );
}