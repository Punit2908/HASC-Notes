// import Callback from "./Components/Callback"
// import ReactMemo from "./Components/ReactMemo"
import { Routes, Route, BrowserRouter } from 'react-router';
import Home from './Pages/Home';
import About from './Pages/About';
import Contact from './Pages/Contact';
import Navbar from './Components/Navbar';
import Product from './Pages/Product';
import Productss from './Pages/Productss';
const App = () => {
  return (
    <div>
      {/* <ReactMemo /> */}
      {/* <Callback /> */}
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/products" element={<Productss />} />
          <Route path="/product/:id" element={<Product />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
};
export default App;
