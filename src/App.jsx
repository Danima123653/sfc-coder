import { Routes, Route, Navigate } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Gallery from "./components/Gallery";
import Feedback from "./components/Feedback";
import Contact from "./components/Contact";
import Events from "./pages/Events";
import LoginPage from "./pages/LoginPage";

const App = () => {

  const user = JSON.parse(localStorage.getItem("user"));
  console.log(user)
  return (
    <div>
      <Header />
      <Routes>

        <Route path="/" element={!user ? <LoginPage /> : <Navigate to={"/home"} />} />

        <Route path="/home" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/eventdetail" element={<Events />} />
        <Route path="/feedback" element={<Feedback />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
      <Footer />
    </div>
  );
};

export default App;
