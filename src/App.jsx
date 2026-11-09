import "./App.scss";
import Footer from "./components/Footer/Footer";
import Header from "./components/Header/Header";
import Hero from "./components/Hero/Hero";
import Home from "./Pages/Home";


function App() {


  return (
    <div className="cinemax">
    <Header/>
    <Hero/>
    <main className="content">
    <Home/>
    </main>
    <Footer/>
    </div>
  );
}

export default App;
