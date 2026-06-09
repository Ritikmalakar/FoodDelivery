import { Route, Routes } from "react-router-dom";
import Footer from "./landing_page/home/Footer";
import HomePage from "./landing_page/home/HomePage";
import Navbar from "./landing_page/home/Navbar";
import Signup from "./landing_page/signup/Signup";
import SupportPage from "./landing_page/support/SupportPage";
import PricingPage from "./landing_page/pricing/PricingPage";
import About from "./landing_page/about/About";
import PageNot from "./landing_page/home/PageNot";
import ProductPage from "./landing_page/product/ProductPage";

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/about" element={<About />} />
        <Route path="/product" element={<ProductPage />} />
        <Route path="/pricing" element={<PricingPage />} />
        <Route path="/support" element={<SupportPage />} />
        <Route path="/*" element={<PageNot />} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;
