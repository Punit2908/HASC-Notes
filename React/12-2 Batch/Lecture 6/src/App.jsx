import { Routes, Route, BrowserRouter } from 'react-router';
import Home from './Pages/Home';
import About from './Pages/About';
import Navbar from './Navbar';
import Products from './Pages/Products';
const App = () => {
  return (
    <div>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/products/:id" element={<Products />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
};
export default App;
