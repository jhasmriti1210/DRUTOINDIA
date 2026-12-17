import { Routes, Route } from "react-router-dom";
import Navbar from "./components/app-layout/navbar";
import Footer from "./components/app-layout/footer";
import Home from "./components/userPages/home";
import About from "./components/userPages/about";
import ContactAbhishek from "./components/userPages/contactfounder";
import Aiconsole from "./components/userPages/atlas_ai_console";
import PrivacyPolicy from "./components/userPages/privacyPolicy";
import MSMEBuyers from "./components/userPages/msme_buyer";
import OverseasBuyers from "./components/userPages/overseas_buyer";
import TermsAndConditions from "./components/userPages/TermsAndConditions";
import Contact from "./components/userPages/contact";
import ScrollToTop from "./components/app-layout/ScrollToTop";
import TextileProducts from "./components/userPages/products/Textiles, Home Loom & Apparel";
import BeautyProducts from "./components/userPages/products/Ayush-beauty&personalcare";
import HandcraftProducts from "./components/userPages/products/Handcraft&homedecor";
import EngineeringgoodsProducts from "./components/userPages/products/Engineeringgoods&autoparts";
import LeatherProducts from "./components/userPages/products/leather&lightengineering";
import JewelleryProducts from "./components/userPages/products/semiprecious&limitationjewellery";
import SpicesProducts from "./components/userPages/products/spices,superfood&wellness";
import SustainableProducts from "./components/userPages/products/sustainablepackaging&alternative";

import NewsDetails from "./components/news/NewsDetails";
import NewsAdminLayout from "./components/admin/NewsAdminLayout";
import AddNews from "./components/admin/AddNews";
import ManageNews from "./components/admin/ManageNews";
import EditNews from "./components/admin/EditNews";

import Blog from "./components/userPages/blog";
import Unsubscribe from "./components/userPages/Unsubscribe";
import Chatbot from "./components/chatbot/ChatBot";
import India from "./components/userPages/india";

function App() {
  return (
    <>
      <ScrollToTop />
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact-abhishek" element={<ContactAbhishek />} />
        <Route path="/why-india" element={<India />} />

        <Route path="/msme-buyers" element={<MSMEBuyers />} />
        <Route path="/overseas-buyers" element={<OverseasBuyers />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/terms-and-conditions" element={<TermsAndConditions />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/aiconsole" element={<Aiconsole />} />
        <Route
          path="/products/Textiles-handloom-Apparel"
          element={<TextileProducts />}
        />
        <Route
          path="/products/Ayush-beauty&personalcare"
          element={<BeautyProducts />}
        />
        <Route
          path="/products/Handcraft&homedecor"
          element={<HandcraftProducts />}
        />
        <Route
          path="/products/Engineeringgoods&autoparts"
          element={<EngineeringgoodsProducts />}
        />
        <Route
          path="/products/leather&lightengineering"
          element={<LeatherProducts />}
        />
        <Route
          path="/products/semiprecious&limitationjewellery"
          element={<JewelleryProducts />}
        />
        <Route
          path="/products/Spices-Superfood&Wellness"
          element={<SpicesProducts />}
        />
        <Route
          path="/products/SustainablePackaging&Alternative"
          element={<SustainableProducts />}
        />

        <Route path="/news/details/:slug" element={<NewsDetails />} />

        <Route path="/admin/news" element={<NewsAdminLayout />}>
          <Route path="add" element={<AddNews />} />
          <Route path="manage" element={<ManageNews />} />
          <Route path="edit/:id" element={<EditNews />} />
        </Route>
        <Route path="/unsubscribe/:token" element={<Unsubscribe />} />
      </Routes>
      {/* <FloatingWhatsApp /> */}

      <Footer />

      <Chatbot />
    </>
  );
}

export default App;
