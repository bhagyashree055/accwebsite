

import { Route, Routes, } from 'react-router-dom';
import About from './components/About/About';
import Contact from './components/Contact/Contact';
import Footer from './components/Footer/Footer';
import Gallery from './components/Gallery/Gallery';
import Header from './components/Header/Header';
import Home from './components/Home/Home';
import Vgallery from './components/VGallery/Vgallery';

function App() {
  return (
    <div >
       <Header/>
       <Routes>
    <Route path="/" element={<Home/>}/>
     <Route path="/about" element={<About/>}/>
     <Route path="/contact" element={<Contact/>}/>
     <Route path="/gallery" element={<Gallery/>}/>
     <Route path="/vgallery" element={<Vgallery/>}/>
    


       </Routes>
      
       
      <Footer/>
    </div>
  );
}

export default App;
