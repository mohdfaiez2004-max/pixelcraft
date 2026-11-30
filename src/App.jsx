import About from './Component/About';
import Contact from './Component/Contact';
import Footer from './Component/Footer';
import Hero from './Component/hero';
import Navbar from './Component/Navbar'
import Services from './Component/Services'
import Work from './Component/Work';

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <Services />
      <Work/>
      <About/>
      <Contact/>
      <Footer/>
    </>
  );
}

export default App;


