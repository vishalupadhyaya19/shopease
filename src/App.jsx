import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar/Navbar";
import Footer from "./components/footer/Footer";
import RollingImage from "./components/RollingImage/RollingImage";
import HomeGallery from "./components/home/HomeGallery";
import Contact from "./components/Contact/Contact";
import ShopPage from "./components/product/ShopPage";
import ProductDetails from "./components/product/ProductDetails";

function HomePage() {
  return (
    <>
      <RollingImage />
      <HomeGallery />
    </>
  );
}

function ContactPage() {
  return <Contact />;
}

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/shop" element={<ShopPage />} />
        <Route path="/shop/:id" element={<ProductDetails />} />
        <Route path="/contact" element={<ContactPage />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}

export default App;
