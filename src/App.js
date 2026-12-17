import React from "react";
import './App.css';
import Navbar from "./components/Navbar/Navbar";
import Products from './components/Products/Products';
import AOS from 'aos';
import 'aos/dist/aos.css';
import TopProducts from "./components/TopProducts/TopProducts";
import Footer from './components/Footer/Footer';
import Popup from "./components/Orders/Popup";
import Message from "./components/Message/Message";
import Users from "./components/Users/Users";
import DarkMode from "./components/DarkMode/DarkMode";
import Banner from "./components/Banner/Banner";


const App = ({toggleTheme}) => {
  const [orderPopup, setOrderPopup] = React.useState(false);

  const handleOrderPopup = () => {
    setOrderPopup(!orderPopup);
  };
  React.useEffect(() => {
    AOS.init({
      offset: 100,
      duration: 800,
      easing: "ease-in-sine",
      delay: 100,
    });
    AOS.refresh();
  }, []);

  return (
      <div>
          <button onClick={toggleTheme}></button>
          <DarkMode />
          <Navbar handleOrderPopup={handleOrderPopup} />
          <Users />
          <Banner />
          <Products />
          <TopProducts handleOrderPopup={handleOrderPopup} />
          <Message />
          <Footer />
          <Popup orderPopup={orderPopup} setOrderPopup={setOrderPopup} />
      </div>
  );
};

export default App;