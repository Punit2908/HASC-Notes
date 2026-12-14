import { Routes, Route, BrowserRouter } from 'react-router';
import Home from './Pages/Home';
import About from './Pages/About';
import Navbar from './Navbar';
const App = () => {
  return (
    <div>
      <BrowserRouter>
        <Navbar />
        <Routes>
        <Route path='/' element={<Home />}/>
        <Route path='/about' element={<About />}/>
        </Routes>
      </BrowserRouter>
    </div>
  );
};
export default App;
